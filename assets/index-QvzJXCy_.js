(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){if(!Number.isInteger(e)||!Number.isInteger(t)||e<=0||t<=0)throw RangeError(`Invalid grid size ${e}x${t}`);return{width:e,height:t,cells:new Uint8Array(e*t)}}function t(e,t){return(e%t+t)%t}function n(e,n,r){return t(r,e.height)*e.width+t(n,e.width)}function r(e,t,r,i){e.cells[n(e,t,r)]=+!!i}function i(t,n=e(t.width,t.height)){let{width:r,height:i,cells:a}=t;if(n.width!==r||n.height!==i)throw RangeError(`Output grid size mismatch`);if(n===t)throw Error(`step() cannot write in place`);let o=n.cells;for(let e=0;e<i;e++){let t=(e===0?i-1:e-1)*r,n=e*r,s=(e===i-1?0:e+1)*r;for(let e=0;e<r;e++){let i=e===0?r-1:e-1,c=e===r-1?0:e+1,l=a[t+i]+a[t+e]+a[t+c]+a[n+i]+a[n+c]+a[s+i]+a[s+e]+a[s+c],u=a[n+e];o[n+e]=+(l===3||u===1&&l===2)}}return n}function a(e){e.cells.fill(0)}function o(e,t=.25,n=Math.random){let{cells:r}=e;for(let e=0;e<r.length;e++)r[e]=+(n()<t)}function s(e,t,n,i){for(let[a,o]of t)r(e,a+n,o+i,!0)}function c(e){let t=0;for(let n=0;n<e.cells.length;n++)t+=e.cells[n];return t}var l=255;function u(e){return e>0?Math.min(l,Math.max(1,Math.round(l/e))):l}var d=class t{width;height;grid;back;ages;trails;generation=0;trailDecay;constructor(t,n,r={}){this.width=t,this.height=n,this.grid=e(t,n),this.back=e(t,n),this.ages=new Uint8Array(t*n),this.trails=new Uint8Array(t*n),this.trailDecay=r.trailDecay??u(80)}get population(){return c(this.grid)}tick(){let e=i(this.grid,this.back);this.back=this.grid,this.grid=e,this.generation++,this.syncMetadata()}paint(e,t,r){let i=n(this.grid,e,t);this.grid.cells[i]=+!!r,this.ages[i]=+!!r,r&&(this.trails[i]=l)}randomize(e=.25,t){o(this.grid,e,t),this.resetMetadata()}stamp(e,t,r){s(this.grid,e,t,r);for(let[i,a]of e){let e=n(this.grid,i+t,a+r);this.ages[e]=1,this.trails[e]=l}}resized(e,n){let r=new t(e,n,{trailDecay:this.trailDecay}),i=Math.floor((e-this.width)/2),a=Math.floor((n-this.height)/2);for(let t=0;t<this.height;t++){let o=t+a;if(!(o<0||o>=n))for(let n=0;n<this.width;n++){let a=n+i;if(a<0||a>=e)continue;let s=t*this.width+n,c=o*e+a;r.grid.cells[c]=this.grid.cells[s],r.ages[c]=this.ages[s],r.trails[c]=this.trails[s]}}return r.generation=this.generation,r}clear(){a(this.grid),this.ages.fill(0),this.trails.fill(0),this.generation=0}resetMetadata(){let{cells:e}=this.grid;for(let t=0;t<e.length;t++)this.ages[t]=e[t],this.trails[t]=e[t]?l:this.trails[t];this.generation=0}syncMetadata(){let{cells:e}=this.grid,{ages:t,trails:n,trailDecay:r}=this;for(let i=0;i<e.length;i++)e[i]?(t[i]=t[i]<l?t[i]+1:l,n[i]=l):(t[i]=0,n[i]=n[i]>r?n[i]-r:0)}};function f(e){let t=[];return e.split(`
`).forEach((e,n)=>{[...e].forEach((e,r)=>{(e===`O`||e===`*`)&&t.push([r,n])})}),t}function p(e,t){let n=f(t.trim());return{name:e,width:Math.max(...n.map(([e])=>e))+1,height:Math.max(...n.map(([,e])=>e))+1,cells:n}}var m={glider:p(`Planeador`,`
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
............OO......................`)},h=[`stop0`,`stop1`,`stop2`,`stop3`,`newborn`,`elder`,`trailFresh`,`trailCold`,`bgDeep`,`bgGlow`,`bgSpark`,`lattice`,`hover`,`bloomTint`],ee=[`cyan`,`magenta`,`acid`,`uv`,`void`,`glass`,`text`,`label`,`muted`],g=e=>{let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},_={psycho:{id:`psycho`,name:`Psycho`,shader:{stop0:[0,1,.95],stop1:[1,.05,.75],stop2:[.65,1,.05],stop3:[.45,.05,1],newborn:[1,1,1],elder:[1,.02,.12],trailFresh:[1,.05,.7],trailCold:[.3,0,1],bgDeep:[.004,0,.015],bgGlow:[.06,0,.1],bgSpark:[0,.02,.03],lattice:[.05,0,.12],hover:[.6,1,1],bloomTint:[1,1,1]},ui:{cyan:g(`#00fff2`),magenta:g(`#ff0dbf`),acid:g(`#a6ff0d`),uv:g(`#730dff`),void:g(`#020005`),glass:g(`#0a0019`),text:g(`#d8f7ff`),label:g(`#9fb6ff`),muted:g(`#7a6aa8`)}},abyssal:{id:`abyssal`,name:`Abisal`,shader:{stop0:[0,.95,.85],stop1:[0,.45,.6],stop2:[.55,1,.9],stop3:[.05,.22,.75],newborn:[.85,1,1],elder:[.85,.95,.25],trailFresh:[.1,.9,.8],trailCold:[0,.12,.4],bgDeep:[0,.006,.014],bgGlow:[0,.05,.075],bgSpark:[0,.04,.03],lattice:[0,.06,.09],hover:[.6,1,.95],bloomTint:[.7,1,1]},ui:{cyan:g(`#22f0dc`),magenta:g(`#d8f24a`),acid:g(`#8cffe6`),uv:g(`#0b3d91`),void:g(`#000408`),glass:g(`#000c14`),text:g(`#d4fbff`),label:g(`#7fc7d9`),muted:g(`#4f7f8c`)}},ember:{id:`ember`,name:`Brasa`,shader:{stop0:[1,.35,.02],stop1:[1,.78,.15],stop2:[.75,.06,.02],stop3:[1,.55,.1],newborn:[1,.97,.85],elder:[.7,.62,.55],trailFresh:[1,.3,0],trailCold:[.25,.05,.02],bgDeep:[.01,.004,.002],bgGlow:[.07,.02,.005],bgSpark:[.04,.015,0],lattice:[.09,.03,.01],hover:[1,.85,.5],bloomTint:[1,.8,.6]},ui:{cyan:g(`#ff7a1a`),magenta:g(`#ffc233`),acid:g(`#ffe9a8`),uv:g(`#8a1a05`),void:g(`#050100`),glass:g(`#140602`),text:g(`#ffeedd`),label:g(`#d9a066`),muted:g(`#8c6a55`)}},aurora:{id:`aurora`,name:`Aurora`,shader:{stop0:[.2,1,.55],stop1:[.6,.3,1],stop2:[.75,.95,1],stop3:[.1,.8,.7],newborn:[.95,1,1],elder:[.85,.2,.9],trailFresh:[.3,1,.6],trailCold:[.2,.1,.55],bgDeep:[.003,.006,.02],bgGlow:[.02,.05,.1],bgSpark:[0,.05,.03],lattice:[.04,.06,.12],hover:[.8,1,1],bloomTint:[.85,1,.95]},ui:{cyan:g(`#3dff9a`),magenta:g(`#a066ff`),acid:g(`#c8f4ff`),uv:g(`#3b1d8f`),void:g(`#01030a`),glass:g(`#040a1c`),text:g(`#e4f6ff`),label:g(`#9fc4ff`),muted:g(`#6a7fa8`)}}},te=Object.keys(_);function ne(e){let t=[...h.map(t=>e.shader[t]),...ee.map(t=>e.ui[t])];return new Float32Array(t.flat())}function re(e){return e.subarray(0,h.length*3)}function ie(e,t,n){let r=new Float32Array(e.length);for(let i=0;i<e.length;i++)r[i]=e[i]*(1-n)+t[i]*n;return r}function ae(e){let t={};return ee.forEach((n,r)=>{let i=(h.length+r)*3,a=[0,1,2].map(t=>Math.round(Math.min(1,Math.max(0,e[i+t]))*255));t[`--${n}-rgb`]=a.join(` `)}),t}var oe=class{from;to;start=-1/0;constructor(e){this.from=e,this.to=e}setTarget(e,t){this.from=this.sample(t).colors,this.to=e,this.start=t}sample(e){let t=Math.min(1,Math.max(0,(e-this.start)/1));if(t>=1)return{colors:this.to,done:!0};let n=t*t*(3-2*t);return{colors:ie(this.from,this.to,n),done:!1}}},se=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ce=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform sampler2D uState;
uniform vec2 uGrid;        // grid size in cells
uniform vec2 uResolution;  // canvas size in pixels
uniform float uTime;
uniform vec2 uHover;       // hovered cell, -1 when none
uniform vec3 uView;        // camera: zoom, center x, center y (normalized grid coords, y down)
uniform vec3 uPal[14];     // palette, in the order of SHADER_SLOTS in palettes.ts

#define NEWBORN uPal[4]
#define ELDER uPal[5]
#define TRAIL_FRESH uPal[6]
#define TRAIL_COLD uPal[7]
#define BG_DEEP uPal[8]
#define BG_GLOW uPal[9]
#define BG_SPARK uPal[10]
#define LATTICE uPal[11]
#define HOVER uPal[12]

// Palette stops, cyclic (Psycho: cyan -> magenta -> acid green -> ultraviolet).
vec3 neon(float t) {
  vec3 c0 = uPal[0];
  vec3 c1 = uPal[1];
  vec3 c2 = uPal[2];
  vec3 c3 = uPal[3];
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
  vec3 color = mix(BG_DEEP, BG_GLOW, pow(neb, 3.0));
  color += BG_SPARK * pow(neb, 6.0) * 4.0;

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
  color += LATTICE * line * 0.35 * smoothstep(4.0, 10.0, pixelsPerCell);

  float hue = uTime * 0.025 + (cell.x + cell.y) * 0.0025;

  if (age > 0.0) {
    // Age drives a clear color journey: white-hot newborn -> neon cycle -> blood-red elder.
    float young = exp(-age * 0.25);
    float ancient = smoothstep(25.0, 120.0, age);
    vec3 c = neon(hue + age * 0.035);
    c = mix(c, NEWBORN, young * 0.6);
    float beat = pow(0.5 + 0.5 * sin(uTime * 2.6 + cell.x * 0.05), 8.0);
    c = mix(c, ELDER * (0.6 + 1.4 * beat), ancient * 0.85);
    float d = length(max(edge - 0.28, 0.0));
    float body = 1.0 - smoothstep(0.08, 0.2, d);
    float core = 1.0 - smoothstep(0.0, 0.32, length(local));
    color += c * (body * 0.85 + core * 0.35) * (1.0 + young * 0.6);
  } else if (trail > 0.0) {
    // Ghost of a dead cell: hot magenta when fresh, cooling to deep ultraviolet smoke.
    vec3 ghost = mix(TRAIL_COLD, TRAIL_FRESH, trail * trail);
    ghost = mix(ghost, neon(hue + 0.5), 0.15);
    float d = length(max(edge - 0.22, 0.0));
    float soft = 1.0 - smoothstep(0.05, 0.3, d);
    color += ghost * pow(trail, 1.1) * soft * 0.85;
  }

  if (cell == uHover) {
    float ring = smoothstep(0.38, 0.45, max(edge.x, edge.y));
    color += HOVER * ring * (0.6 + 0.4 * sin(uTime * 8.0));
  }

  outColor = vec4(color, 1.0);
}`,le=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uSrc;
void main() {
  vec3 c = texture(uSrc, vUv).rgb;
  float l = max(c.r, max(c.g, c.b));
  outColor = vec4(c * smoothstep(0.55, 1.4, l), 1.0);
}`,ue=`#version 300 es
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
}`,de=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uScene;
uniform sampler2D uBloomA;
uniform sampler2D uBloomB;
uniform vec2 uResolution;
uniform float uTime;
uniform float uDread; // 0..1, rises with population churn
uniform vec3 uBloomTint;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

vec3 sampleAll(vec2 uv) {
  return texture(uScene, uv).rgb + (texture(uBloomA, uv).rgb * 0.6 + texture(uBloomB, uv).rgb * 0.9) * uBloomTint;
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
}`,fe=class{canvas;gl;cells;bright;blur;composite;stateTex;stateBytes;gridW=0;gridH=0;hdrFormat;scene;half;quarter;palette=re(ne(_.psycho));constructor(e,t,n){this.canvas=e;let r=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!r)throw Error(`WebGL2 no está disponible en este navegador.`);this.gl=r;let i=r.getExtension(`EXT_color_buffer_float`)||r.getExtension(`EXT_color_buffer_half_float`);this.hdrFormat=i?{internal:r.RGBA16F,type:r.HALF_FLOAT}:{internal:r.RGBA8,type:r.UNSIGNED_BYTE};let a=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.cells=this.createProgram(ce,[`uState`,`uGrid`,`uResolution`,`uTime`,`uHover`,`uView`,`uPal`]),this.bright=this.createProgram(le,[`uSrc`]),this.blur=this.createProgram(ue,[`uSrc`,`uDir`]),this.composite=this.createProgram(de,[`uScene`,`uBloomA`,`uBloomB`,`uResolution`,`uTime`,`uDread`,`uBloomTint`]),this.stateTex=r.createTexture(),this.setGrid(t,n),this.resize()}setGrid(e,t){let{gl:n}=this;this.gridW=e,this.gridH=t,this.stateBytes=new Uint8Array(e*t*2),n.bindTexture(n.TEXTURE_2D,this.stateTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.texImage2D(n.TEXTURE_2D,0,n.RG8,e,t,0,n.RG,n.UNSIGNED_BYTE,this.stateBytes),this.setFilter(n.NEAREST)}setPalette(e){this.palette=re(e)}resize(){let e=Math.min(window.devicePixelRatio||1,2),t=Math.max(1,Math.floor(this.canvas.clientWidth*e)),n=Math.max(1,Math.floor(this.canvas.clientHeight*e));if(this.canvas.width=t,this.canvas.height=n,this.scene)for(let e of[this.scene,...this.half,...this.quarter])this.deleteTarget(e);this.scene=this.createTarget(t,n),this.half=[this.createTarget(t>>1,n>>1),this.createTarget(t>>1,n>>1)],this.quarter=[this.createTarget(t>>2,n>>2),this.createTarget(t>>2,n>>2)]}render(e){let{gl:t}=this,n=this.stateBytes;for(let t=0,r=0;t<e.ages.length;t++,r+=2)n[r]=e.ages[t],n[r+1]=e.trails[t];t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.stateTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gridW,this.gridH,t.RG,t.UNSIGNED_BYTE,n),this.use(this.cells,this.scene),t.uniform1i(this.cells.uniforms.uState,0),t.uniform2f(this.cells.uniforms.uGrid,this.gridW,this.gridH),t.uniform2f(this.cells.uniforms.uResolution,this.scene.width,this.scene.height),t.uniform1f(this.cells.uniforms.uTime,e.time);let r=e.hover??[-1,-1];t.uniform2f(this.cells.uniforms.uHover,r[0],r[1]),t.uniform3f(this.cells.uniforms.uView,e.camera.zoom,e.camera.cx,e.camera.cy),t.uniform3fv(this.cells.uniforms.uPal,this.palette),this.draw(),this.use(this.bright,this.half[0]),this.bindTex(0,this.scene.tex),t.uniform1i(this.bright.uniforms.uSrc,0),this.draw(),this.blurPair(this.half,this.half[0].tex),this.blurPair(this.quarter,this.half[0].tex),this.use(this.composite,null),this.bindTex(0,this.scene.tex),this.bindTex(1,this.half[0].tex),this.bindTex(2,this.quarter[0].tex);let i=this.composite.uniforms;t.uniform1i(i.uScene,0),t.uniform1i(i.uBloomA,1),t.uniform1i(i.uBloomB,2),t.uniform2f(i.uResolution,this.canvas.width,this.canvas.height),t.uniform1f(i.uTime,e.time),t.uniform1f(i.uDread,e.dread);let a=(h.length-1)*3;t.uniform3f(i.uBloomTint,this.palette[a],this.palette[a+1],this.palette[a+2]),this.draw()}blurPair(e,t){let{gl:n}=this,[r,i]=e;this.use(this.blur,i),this.bindTex(0,t),n.uniform1i(this.blur.uniforms.uSrc,0),n.uniform2f(this.blur.uniforms.uDir,1/i.width,0),this.draw(),this.use(this.blur,r),this.bindTex(0,i.tex),n.uniform2f(this.blur.uniforms.uDir,0,1/r.height),this.draw()}use(e,t){let{gl:n}=this;n.useProgram(e.program),n.bindFramebuffer(n.FRAMEBUFFER,t?t.fbo:null),n.viewport(0,0,t?t.width:this.canvas.width,t?t.height:this.canvas.height)}bindTex(e,t){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D,t)}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}setFilter(e){let{gl:t}=this;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}deleteTarget(e){this.gl.deleteFramebuffer(e.fbo),this.gl.deleteTexture(e.tex)}createTarget(e,t){let{gl:n}=this,r=Math.max(1,e),i=Math.max(1,t),a=n.createTexture();n.bindTexture(n.TEXTURE_2D,a),n.texImage2D(n.TEXTURE_2D,0,this.hdrFormat.internal,r,i,0,n.RGBA,this.hdrFormat.type,null),this.setFilter(n.LINEAR);let o=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),{fbo:o,tex:a,width:r,height:i}}createProgram(e,t){let{gl:n}=this,r=n.createProgram();if(n.attachShader(r,this.compile(n.VERTEX_SHADER,se)),n.attachShader(r,this.compile(n.FRAGMENT_SHADER,e)),n.bindAttribLocation(r,0,`aPos`),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(`Program link failed: ${n.getProgramInfoLog(r)}`);n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let i={};for(let e of t)i[e]=n.getUniformLocation(r,e);return{program:r,uniforms:i}}compile(e,t){let{gl:n}=this,r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(`Shader compile failed: ${n.getShaderInfoLog(r)}`);return r}},pe=4.5;function me(e,t){let n=Math.max(1,e),r=Math.max(1,t),i=Math.max(1,Math.min(320,Math.floor(n/(Math.min(n,r)<700?7:pe)))),a=n/i;return{cols:i,rows:Math.max(1,Math.round(r/a))}}var he=.25,v={progression:`circleOfFifths`,scale:`pentatonicMajor`,key:0,playStyle:`arpeggio`,pulsesPerChord:16},ge=[{degree:`I`,offset:0,quality:`major`},{degree:`V`,offset:7,quality:`major`},{degree:`vi`,offset:9,quality:`minor`},{degree:`IV`,offset:5,quality:`major`}],_e=[{degree:`i`,offset:0,quality:`minor`},{degree:`VII`,offset:10,quality:`major`},{degree:`VI`,offset:8,quality:`major`},{degree:`VII`,offset:10,quality:`major`}],ve={pentatonicMajor:[0,2,4,7,9],pentatonicMinor:[0,3,5,7,10],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11]},ye=[`circleOfFifths`,`popAxis`,`modal`,`drone`],be=Object.keys(ve),xe=[`arpeggio`,`chord`,`melody`],Se=3,Ce=3,we=36,y=e=>(e%12+12)%12;function Te(e){return e===`pentatonicMinor`||e===`dorian`?{degree:`i`,offset:0,quality:`minor`}:{degree:`I`,offset:0,quality:`major`}}function Ee(e){switch(e.progression){case`modal`:return _e;case`drone`:return[Te(e.scale)];default:return ge}}function De(e,t=v){let n=Math.max(1,Math.round(t.pulsesPerChord)),r=Math.floor(Math.max(0,e)/n),i=Ee(t),a=i[r%i.length],o=t.progression===`circleOfFifths`?Math.floor(r/i.length):0,s=y(t.key+o*7);return{key:s,root:y(s+a.offset),quality:a.quality,degree:a.degree}}function Oe(e){return[0,e.quality===`major`?4:3,7].map(t=>y(e.root+t))}function ke(e,t){return ve[t].map(t=>y(e.key+t))}function Ae(e,t=v.scale){let n=Oe(e),r=e=>n.some(t=>y(e-t)===1||y(t-e)===1),i=new Set(n);for(let a of ke(e,t))!n.includes(a)&&!r(a)&&i.add(a);return[...i].map(t=>y(t-e.root)).sort((e,t)=>e-t)}function je(e,t,n,r,i,a=v.scale){let o=Ae(i,a),s=Math.min(o.length-1,Math.max(0,Math.floor(e*o.length/n)));return 12*(Se+(2-Math.min(2,Math.max(0,Math.floor(t*Ce/r))))+1)+i.root+o[s]}function Me(e){return e<=0?0:Math.min(.85,.25+Math.log1p(e)/Math.log1p(400)*.6)}function Ne(e,t,n,r,i,a,o=v.scale){let s=new Set,c=Math.min(e.length,i*4);for(let l=0;l<c&&s.size<i;l++){let c=e.length<=i?e[l]:e[Math.floor(a()*e.length)];s.add(je(c%t,Math.floor(c/t),t,n,r,o))}return[...s].sort((e,t)=>e-t)}function Pe(e){return e>0?Math.max(1,Math.ceil(e*he-1e-9)):1}function Fe(e,t,n){if(t===null||!(n>0))return e;let r=Math.max(1,Math.ceil((e-t)/n-.25));return Math.max(e,t+r*n)}function Ie(e,t,n){let r=t*.5/Math.max(1,e),i=Math.min(.012,r*.3);return Array.from({length:e},(e,t)=>t*r+n()*i)}function Le(e,t){return e===`melody`?Math.min(1,t):t}function Re(e,t,n,r){return e===`arpeggio`?Ie(t,n,r):Array.from({length:t},()=>r()*.008)}function ze(e,t){return e>=40&&t<=e*.7}function Be(e){let t=we+e.root;return[t,t+1,t+6]}function Ve(e){let t=we+e.root;return[t,t+7,t+12]}function He(e){let t=we+e.root-(e.root>6?12:0);return[t,t+7]}function Ue(e){let t=He(e)[0];return t-5>=31?t-5:t}function We(e,t=120){let n=[],r=0;for(let i=0;i<e.length;i++){let a=e[i];a===1?n.push(i):a>=t&&r++}return{births:n,elders:r}}var Ge=class{maxVoices;starts=[];ends=[];constructor(e){this.maxVoices=e}allocate(e,t){let n=this.ends.findIndex(t=>t<=e),r=null;return n===-1&&this.ends.length<this.maxVoices?n=this.ends.length:n===-1&&(n=this.starts.indexOf(Math.min(...this.starts)),r=n),this.starts[n]=e,this.ends[n]=e+t,{id:n,stolen:r}}activeCount(e){return this.ends.filter(t=>t>e).length}},Ke=12,qe=8,Je=class{rng;maxNotes;tick=0;pulse=0;chord=null;lastPopulation=null;pendingResolution=!1;tensionCooldown=0;elderCooldown=0;harmony={...v};constructor(e=Math.random,t=3){this.rng=e,this.maxNotes=t}setHarmony(e){this.harmony={...this.harmony,...e}}get settings(){return this.harmony}advance(e){let t=Pe(e.genPerSecond),n=this.tick%t===0;if(this.tick++,!n)return null;let r=e.genPerSecond>0?t/e.genPerSecond:he,{scale:i,playStyle:a}=this.harmony,o=De(this.pulse,this.harmony),s=this.chord===null||this.chord.root!==o.root||this.chord.quality!==o.quality;this.chord=o;let c=Le(a,this.maxNotes),l=Ne(e.births,e.width,e.height,o,c,this.rng,i),u=Re(a,l.length,r,this.rng),d=Me(e.births.length),f=l.map((e,t)=>({midi:e,velocity:d*(.85+.15*this.rng()),offset:u[t]})),p=null,m=null;this.pendingResolution?(m=Ve(o),this.pendingResolution=!1):this.tensionCooldown===0&&this.lastPopulation!==null&&ze(this.lastPopulation,e.population)&&(p=Be(o),this.pendingResolution=!0,this.tensionCooldown=qe),this.tensionCooldown>0&&p===null&&this.tensionCooldown--,this.lastPopulation=e.population;let h=null;this.elderCooldown>0?this.elderCooldown--:e.elders>0&&this.rng()<Math.min(.2,e.elders/300)&&(h=Ue(o),this.elderCooldown=Ke);let ee={pulse:this.pulse,pulseSeconds:r,chord:o,chordChanged:s,drone:s?He(o):null,notes:f,tension:p,resolution:m,elder:h};return this.pulse++,ee}},Ye=14,Xe=.03,b=e=>440*2**((e-69)/12),Ze=class{ctx=null;master;bus;reverbSend;delaySend;droneOscs=[];droneGain;voices=new Ge(Ye);live=new Map;lastPulse=null;volume=.6;enabled=!0;instrument=`piano`;noise=null;unlock(){if(this.enabled){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildGraph(this.ctx)}this.ctx.resume(),this.applyVolume()}}setEnabled(e){this.enabled=e,this.ctx&&(this.applyVolume(),e?this.ctx.resume():(this.lastPulse=null,this.ctx.suspend()))}setVolume(e){this.volume=Math.min(1,Math.max(0,e)),this.applyVolume()}setInstrument(e){this.instrument=e}play(e){let t=this.ctx;if(!t||!this.enabled||t.state!==`running`)return;let n=Fe(t.currentTime+Xe,this.lastPulse,e.pulseSeconds);this.lastPulse=n,e.drone&&this.glideDrone(e.drone,n);for(let t of e.notes)this.melodyNote(t.midi,t.velocity,n+t.offset);if(e.tension)for(let t of e.tension)this.pad(t,n,.09,1.4,500);if(e.resolution)for(let t of e.resolution)this.pad(t,n+.05,.07,2.6,700);e.elder!==null&&this.pad(e.elder,n,.12,3.5,260)}applyVolume(){if(!this.ctx)return;let e=this.enabled?this.volume*this.volume*.9:0;this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}buildGraph(e){let t=e.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=10,t.ratio.value=12,t.attack.value=.003,t.release.value=.25,this.master=e.createGain(),this.master.gain.value=0,t.connect(this.master).connect(e.destination),this.bus=e.createGain(),this.bus.gain.value=.8,this.bus.connect(t),this.noise=Qe(e,2);let n=e.createConvolver();n.buffer=$e(e,2.8,2.5),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.35,this.bus.connect(this.reverbSend).connect(n).connect(t);let r=e.createDelay(1);r.delayTime.value=.375;let i=e.createGain();i.gain.value=.28;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=2200,this.delaySend=e.createGain(),this.delaySend.gain.value=.18,this.bus.connect(this.delaySend).connect(r).connect(a).connect(i).connect(r),a.connect(t);let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=320,this.droneGain=e.createGain(),this.droneGain.gain.value=0,o.connect(this.droneGain).connect(this.bus),this.droneOscs=[0,1].map(t=>{let n=e.createOscillator();return n.type=t===0?`triangle`:`sine`,n.frequency.value=65,n.connect(o),n.start(),n})}glideDrone(e,t){e.forEach((e,n)=>this.droneOscs[n]?.frequency.setTargetAtTime(b(e),t,.4)),this.droneGain.gain.setTargetAtTime(.11,t,1.5)}melodyNote(e,t,n){switch(this.instrument){case`panFlute`:return this.panFlute(e,t,n);case`handpan`:return this.handpan(e,t,n);case`pad`:return this.ambientPad(e,t,n);default:return this.piano(e,t,n)}}panFlute(e,t,n){let r=this.ctx,i=b(e),a=1.9;this.claimVoice(n,a);let o=r.createGain(),s=.2*t;o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(s,n+.14),o.gain.setTargetAtTime(s*.75,n+.14,.3),o.gain.setTargetAtTime(0,n+a-.6,.12),o.connect(this.bus);let c=r.createBiquadFilter();c.type=`lowpass`,c.frequency.value=Math.min(8e3,i*4),c.connect(o);let l=r.createOscillator();l.frequency.value=5;let u=r.createGain();u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(i*.004,n+.6),l.connect(u);let d=[[`sine`,1,1],[`triangle`,1,.25],[`sine`,2,.08]].map(([e,t,n])=>{let a=r.createOscillator();a.type=e,a.frequency.value=i*t,u.connect(a.frequency);let o=r.createGain();return o.gain.value=n,a.connect(o).connect(c),a}),f=r.createBufferSource();f.buffer=this.noise,f.loop=!0;let p=r.createBiquadFilter();p.type=`bandpass`,p.frequency.value=Math.min(9e3,i*2),p.Q.value=1.2;let m=r.createGain();m.gain.setValueAtTime(0,n),m.gain.linearRampToValueAtTime(.55,n+.05),m.gain.setTargetAtTime(.12,n+.05,.15),f.connect(p).connect(m).connect(o);let h=[...d,l,f];for(let e of h)e.start(n),e.stop(n+a+.05);this.trackVoice(o,h)}handpan(e,t,n){let r=this.ctx,i=b(e),a=3.6;this.claimVoice(n,a);let o=r.createGain();o.gain.value=.26*t;let s=r.createBiquadFilter();s.type=`lowpass`,s.frequency.value=Math.min(7e3,i*6),s.connect(o).connect(this.bus);let c=[[1,1,a],[2,.45,a*.6],[2.98,.22,a*.4],[5.43,.05,.5]].map(([e,t,o])=>{let c=r.createOscillator();c.type=`sine`,c.frequency.value=i*e;let l=r.createGain();return l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(t,n+.012),l.gain.exponentialRampToValueAtTime(1e-4,n+o),c.connect(l).connect(s),c.start(n),c.stop(n+a+.05),c});this.trackVoice(o,c)}ambientPad(e,t,n){let r=this.ctx,i=b(e);this.claimVoice(n,5);let a=r.createGain(),o=.07*t;a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(o,n+1.2),a.gain.setTargetAtTime(0,n+2,.7);let s=r.createBiquadFilter();s.type=`lowpass`,s.Q.value=.7,s.frequency.setValueAtTime(Math.min(2400,i*1.5),n),s.frequency.linearRampToValueAtTime(Math.min(4e3,i*3),n+1.5),s.frequency.linearRampToValueAtTime(Math.min(2400,i*1.2),n+5),s.connect(a).connect(this.bus);let c=[[`sawtooth`,-9,.5],[`sawtooth`,0,.5],[`sawtooth`,8,.5],[`sine`,-1200,.6]].map(([e,t,a])=>{let o=r.createOscillator();o.type=e,o.frequency.value=i,o.detune.value=t;let c=r.createGain();return c.gain.value=a,o.connect(c).connect(s),o.start(n),o.stop(n+5+.05),o});this.trackVoice(a,c)}piano(e,t,n){let r=this.ctx,i=b(e),a=Math.max(1.2,3.2-(e-48)*.05);this.claimVoice(n,a);let o=r.createBiquadFilter();o.type=`lowpass`,o.Q.value=.4,o.frequency.setValueAtTime(Math.min(9e3,i*5+t*2500),n),o.frequency.exponentialRampToValueAtTime(Math.max(200,i*1.5),n+a*.6);let s=r.createGain(),c=.22*t;s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(c,n+.006),s.gain.exponentialRampToValueAtTime(c*.35,n+.25),s.gain.exponentialRampToValueAtTime(1e-4,n+a),o.connect(s).connect(this.bus);let l=[[`triangle`,1,0,1],[`sine`,2,4,.35],[`sine`,3,-3,.12]].map(([e,t,s,c])=>{let l=r.createOscillator();l.type=e,l.frequency.value=i*t,l.detune.value=s;let u=r.createGain();return u.gain.value=c,l.connect(u).connect(o),l.start(n),l.stop(n+a+.05),l});this.trackVoice(s,l)}pad(e,t,n,r,i){let a=this.ctx;this.claimVoice(t,r);let o=a.createBiquadFilter();o.type=`lowpass`,o.frequency.value=i;let s=a.createGain();s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(n,t+Math.min(.4,r*.2)),s.gain.exponentialRampToValueAtTime(1e-4,t+r),o.connect(s).connect(this.bus);let c=a.createOscillator();c.type=`triangle`,c.frequency.value=b(e),c.connect(o),c.start(t),c.stop(t+r+.05),this.trackVoice(s,[c])}pendingId=0;claimVoice(e,t){let{id:n,stolen:r}=this.voices.allocate(e,t);if(r!==null){let t=this.live.get(r);if(t){t.gain.gain.cancelScheduledValues(e),t.gain.gain.setTargetAtTime(0,e,.02);for(let n of t.oscillators)n.stop(e+.15)}}this.pendingId=n}trackVoice(e,t){let n=this.pendingId;this.live.set(n,{gain:e,oscillators:t}),t[0].onended=()=>{this.live.get(n)?.gain===e&&this.live.delete(n),e.disconnect()}}};function Qe(e,t){let n=e.createBuffer(1,Math.floor(e.sampleRate*t),e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return n}function $e(e,t,n){let r=Math.floor(e.sampleRate*t),i=e.createBuffer(2,r,e.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<r;e++)t[e]=(Math.random()*2-1)*(1-e/r)**n}return i}var et=[`piano`,`panFlute`,`handpan`,`pad`],tt=[`Do`,`Do♯`,`Re`,`Mi♭`,`Mi`,`Fa`,`Fa♯`,`Sol`,`La♭`,`La`,`Si♭`,`Si`],nt={piano:`Piano`,panFlute:`Flauta de pan`,handpan:`Handpan`,pad:`Pad ambiental`},rt={circleOfFifths:`Círculo de quintas`,popAxis:`I–V–vi–IV`,modal:`Modal suave`,drone:`Drone`},it={pentatonicMajor:`Pentatónica mayor`,pentatonicMinor:`Pentatónica menor`,dorian:`Dórica`,lydian:`Lidia`},at={arpeggio:`Arpegio`,chord:`Acorde`,melody:`Melodía`},ot=4,st=Array.from({length:28/ot+1},(e,t)=>4+t*ot),x=(e,t)=>e.map(e=>({value:e,label:t[e]})),S={instrument:x(et,nt),progression:x(ye,rt),scale:x(be,it),key:tt.map((e,t)=>({value:t,label:e})),playStyle:x(xe,at),pulsesPerChord:st,palette:te.map(e=>({value:e,label:_[e].name}))},ct={instrument:`piano`,progression:v.progression,scale:v.scale,key:v.key,playStyle:v.playStyle,pulsesPerChord:v.pulsesPerChord,palette:`psycho`},C=(e,t)=>e[Math.min(e.length-1,Math.floor(t()*e.length))];function lt(e=Math.random){return{instrument:C(et,e),progression:C(ye,e),scale:C(be,e),key:C(S.key,e).value,playStyle:C(xe,e),pulsesPerChord:C(st,e),palette:C(te,e)}}function ut(e){return[nt[e.instrument],rt[e.progression],it[e.scale],tt[e.key],at[e.playStyle],`${e.pulsesPerChord} pulsos`,_[e.palette].name].join(` · `)}var w=(e,t,n)=>e.includes(t)?t:n;function dt(e){let t=typeof e==`object`&&e?e:{},n=ct;return{instrument:w(et,t.instrument,n.instrument),progression:w(ye,t.progression,n.progression),scale:w(be,t.scale,n.scale),key:w(S.key.map(e=>e.value),t.key,n.key),playStyle:w(xe,t.playStyle,n.playStyle),pulsesPerChord:w(st,t.pulsesPerChord,n.pulsesPerChord),palette:w(te,t.palette,n.palette)}}var ft=`psycho-conway:settings`;function pt(e){try{let t=e?.getItem(ft);return dt(t?JSON.parse(t):null)}catch{return{...ct}}}function mt(e,t){try{t?.setItem(ft,JSON.stringify(e))}catch{}}var T=Object.freeze({zoom:1,cx:.5,cy:.5});function ht(e){let t=e.canvasW/e.canvasH,n=e.gridW/e.gridH;return t>n?[t/n,1]:[1,n/t]}function gt(e,t,n,r=T){let[i,a]=ht(n),o=(e/n.canvasW-.5)*i,s=(t/n.canvasH-.5)*a;return[o/r.zoom+r.cx,s/r.zoom+r.cy]}function _t(e,t,n,r,i,a,o=T){let[s,c]=gt(e,t,{canvasW:n,canvasH:r,gridW:i,gridH:a},o);return s<0||s>=1||c<0||c>=1?null:[Math.floor(s*i),Math.floor(c*a)]}function E(e,t,n){return Math.min(n,Math.max(t,e))}function vt(e){let t=E(e.zoom,1,16),n=.5/t;return{zoom:t,cx:E(e.cx,n,1-n),cy:E(e.cy,n,1-n)}}function yt(e,t,n,r,i){let a=E(e.zoom*r,1,16),[o,s]=gt(t,n,i,e),[c,l]=ht(i),u=(t/i.canvasW-.5)*c,d=(n/i.canvasH-.5)*l;return vt({zoom:a,cx:o-u/a,cy:s-d/a})}function bt(e,t,n,r){let[i,a]=ht(r);return vt({zoom:e.zoom,cx:e.cx-t/r.canvasW*i/e.zoom,cy:e.cy-n/r.canvasH*a/e.zoom})}var D=1.6,xt=`(max-width: 640px)`,St=3200;function O(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t}var k=O(`stage`),A={play:O(`play`),step:O(`step`),random:O(`random`),clear:O(`clear`),speed:O(`speed`),speedOut:O(`speed-out`),persistence:O(`persistence`),persistenceOut:O(`persistence-out`),tool:O(`tool`),panel:O(`panel`),panelToggle:O(`panel-toggle`),sound:O(`sound`),volume:O(`volume`),volumeOut:O(`volume-out`),shuffle:O(`shuffle`),instrument:O(`instrument`),progression:O(`progression`),scale:O(`scale`),key:O(`key`),playStyle:O(`play-style`),chordTempo:O(`chord-tempo`),chordTempoOut:O(`chord-tempo-out`),palette:O(`palette`),toast:O(`toast`),zoomIn:O(`zoom-in`),zoomOut:O(`zoom-out`),zoomReset:O(`zoom-reset`),zoomOutput:O(`zoom-level`),gen:O(`gen`),pop:O(`pop`),fps:O(`fps`)};A.persistence.value=`80`,A.persistenceOut.textContent=A.persistence.value;var Ct=me(window.innerWidth,window.innerHeight),j=new d(Ct.cols,Ct.rows,{trailDecay:u(80)}),M={...T},N;try{N=new fe(k,j.width,j.height)}catch(e){let t=O(`fatal`);throw t.hidden=!1,t.textContent=`El vacío no pudo abrirse: ${e.message}`,e}var P=!0,wt=Number(A.speed.value),F=0,I=null,L=0;function R(e){P=e,A.play.textContent=P?`❚❚ Pausar`:`▶ Iniciar`,A.play.setAttribute(`aria-pressed`,String(P))}var z=new Ze,Tt=new Je,B=!0;function Et(e){B=e,A.sound.textContent=e?`♪ Sonido: sí`:`♪ Sonido: no`,A.sound.setAttribute(`aria-pressed`,String(e)),z.setEnabled(e),e&&z.unlock()}var Dt=(()=>{try{return window.localStorage}catch{return null}})(),V=pt(Dt),Ot=new oe(ne(_[V.palette])),kt=!0;function H(e,t){e.replaceChildren(...t.map(e=>new Option(e.label,String(e.value))))}H(A.instrument,S.instrument),H(A.progression,S.progression),H(A.scale,S.scale),H(A.key,S.key),H(A.playStyle,S.playStyle),H(A.palette,S.palette);function U(e){let t=e.palette!==V.palette;V=e,z.setInstrument(e.instrument),Tt.setHarmony({progression:e.progression,scale:e.scale,key:e.key,playStyle:e.playStyle,pulsesPerChord:e.pulsesPerChord}),t&&(Ot.setTarget(ne(_[e.palette]),performance.now()/1e3),kt=!0),A.instrument.value=e.instrument,A.progression.value=e.progression,A.scale.value=e.scale,A.key.value=String(e.key),A.playStyle.value=e.playStyle,A.chordTempo.value=String(e.pulsesPerChord),A.chordTempoOut.textContent=String(e.pulsesPerChord),A.palette.value=e.palette,mt(e,Dt)}function At(e){if(!kt)return;let{colors:t,done:n}=Ot.sample(e);N.setPalette(t);let r=document.documentElement.style;for(let[e,n]of Object.entries(ae(t)))r.setProperty(e,n);kt=!n}var jt=0;function Mt(e){A.toast.textContent=e,A.toast.hidden=!1,window.clearTimeout(jt),jt=window.setTimeout(()=>{A.toast.hidden=!0},St)}function Nt(){let e=lt();U(e),Mt(`🎲 ${ut(e)}`)}var W=(e,t,n)=>e.addEventListener(`change`,()=>U({...V,[t]:n(e.value)}));W(A.instrument,`instrument`,e=>e),W(A.progression,`progression`,e=>e),W(A.scale,`scale`,e=>e),W(A.key,`key`,Number),W(A.playStyle,`playStyle`,e=>e),W(A.palette,`palette`,e=>e),A.chordTempo.addEventListener(`input`,()=>U({...V,pulsesPerChord:Number(A.chordTempo.value)})),A.shuffle.addEventListener(`click`,Nt),U(V);function Pt(e){if(!B)return;let{births:t,elders:n}=We(j.ages),r=Tt.advance({births:t,elders:n,population:e,width:j.width,height:j.height,genPerSecond:P?wt:0});r&&z.play(r)}function Ft(){let e=j.population;j.tick();let t=j.population,n=Math.abs(t-e)/(j.width*j.height*.004);L=Math.min(1,L*.9+n*.1),Pt(t)}function It(){j.randomize(.2),L=1}A.play.addEventListener(`click`,()=>R(!P)),A.step.addEventListener(`click`,()=>{R(!1),Ft()}),A.random.addEventListener(`click`,It),A.clear.addEventListener(`click`,()=>{j.clear(),L=.6}),A.speed.addEventListener(`input`,()=>{wt=Number(A.speed.value),A.speedOut.textContent=A.speed.value}),A.sound.addEventListener(`click`,()=>Et(!B)),A.volume.addEventListener(`input`,()=>{z.setVolume(Number(A.volume.value)/100),A.volumeOut.textContent=A.volume.value}),z.setVolume(Number(A.volume.value)/100);for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,()=>{B&&z.unlock()},{capture:!0});A.persistence.addEventListener(`input`,()=>{j.trailDecay=u(Number(A.persistence.value)),A.persistenceOut.textContent=A.persistence.value});function Lt(e){A.panel.classList.toggle(`collapsed`,!e),A.panelToggle.setAttribute(`aria-expanded`,String(e)),A.panelToggle.textContent=e?`✕ Cerrar`:`☰ Controles`}A.panelToggle.addEventListener(`click`,()=>Lt(A.panel.classList.contains(`collapsed`))),Lt(!window.matchMedia(xt).matches);function G(){let e=k.getBoundingClientRect();return{canvasW:e.width,canvasH:e.height,gridW:j.width,gridH:j.height}}function K(e){M=e,A.zoomOutput.textContent=`${M.zoom.toFixed(+(M.zoom<10))}×`,A.zoomOut.disabled=M.zoom<=1}function q(e){let t=G();K(yt(M,t.canvasW/2,t.canvasH/2,e,t))}A.zoomIn.addEventListener(`click`,()=>q(D)),A.zoomOut.addEventListener(`click`,()=>q(1/D)),A.zoomReset.addEventListener(`click`,()=>K({...T})),K(M),k.addEventListener(`wheel`,e=>{e.preventDefault();let t=k.getBoundingClientRect(),n=Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015));K(yt(M,e.clientX-t.left,e.clientY-t.top,n,G()))},{passive:!1}),window.addEventListener(`keydown`,e=>{if(!(e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement))switch(e.key.toLowerCase()){case` `:e.preventDefault(),R(!P);break;case`n`:R(!1),Ft();break;case`r`:It();break;case`c`:j.clear();break;case`a`:!e.metaKey&&!e.ctrlKey&&Nt();break;case`+`:case`=`:q(D);break;case`-`:q(1/D);break;case`0`:K({...T})}});var J=null,Y=null;function Rt(e){let t=k.getBoundingClientRect();return _t(e.clientX-t.left,e.clientY-t.top,t.width,t.height,j.width,j.height,M)}function zt(e,t,n){let[r,i]=e,[a,o]=t,s=Math.abs(a-r),c=r<a?1:-1,l=-Math.abs(o-i),u=i<o?1:-1,d=s+l;for(;j.paint(r,i,n),r!==a||i!==o;){let e=2*d;e>=l&&(d+=l,r+=c),e<=s&&(d+=s,i+=u)}}var X=new Map,Z=!1,Q=null;function Bt(e){let t=k.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function Vt(){let[e,t]=[...X.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,dist:Math.hypot(e.x-t.x,e.y-t.y)}}function Ht(){J=null,Y=null}k.addEventListener(`contextmenu`,e=>e.preventDefault()),k.addEventListener(`pointerdown`,e=>{if(k.setPointerCapture(e.pointerId),X.set(e.pointerId,Bt(e)),X.size>=2){Ht(),Z=!1,Q=Vt();return}let t=A.tool.value;if(e.button===1||t===`pan`){e.preventDefault(),Z=!0;return}let n=Rt(e);if(n){if(e.button===0&&t in m){let e=m[t];j.stamp(e.cells,n[0]-(e.width>>1),n[1]-(e.height>>1))}else J=e.button!==2&&t!==`erase`,j.paint(n[0],n[1],J),Y=n}}),k.addEventListener(`pointermove`,e=>{let t=X.get(e.pointerId),n=Bt(e);if(t&&X.set(e.pointerId,n),I=e.pointerType===`mouse`?Rt(e):null,Q&&X.size>=2){let e=Vt(),t=G(),n=yt(M,e.x,e.y,Q.dist>0?e.dist/Q.dist:1,t);n=bt(n,e.x-Q.x,e.y-Q.y,t),K(n),Q=e;return}if(Z&&t){K(bt(M,n.x-t.x,n.y-t.y,G()));return}let r=Rt(e);J!==null&&r&&(zt(Y??r,r,J),Y=r)});function Ut(e){X.delete(e.pointerId),X.size<2&&(Q=null),X.size===0&&(Z=!1,Ht())}k.addEventListener(`pointerup`,Ut),k.addEventListener(`pointercancel`,Ut),k.addEventListener(`pointerleave`,()=>{I=null});var Wt=0;function Gt(){N.resize();let{cols:e,rows:t}=me(window.innerWidth,window.innerHeight);(e!==j.width||t!==j.height)&&(j=j.resized(e,t),N.setGrid(e,t),I=null,Ht(),K({...T}))}window.addEventListener(`resize`,()=>{N.resize(),window.clearTimeout(Wt),Wt=window.setTimeout(Gt,150)});var $=performance.now(),Kt=0,qt=$,Jt=$;function Yt(e){let t=Math.min(.25,(e-$)/1e3);if($=e,P){F+=t*wt;let e=0;for(;F>=1&&e<4;)Ft(),--F,e++;e===4&&(F=0)}L*=.985,At(e/1e3),N.render({ages:j.ages,trails:j.trails,time:(e-Jt)/1e3,hover:I,dread:L,camera:M}),Kt++,e-qt>=500&&(A.fps.textContent=String(Math.round(Kt*1e3/(e-qt))),Kt=0,qt=e),A.gen.textContent=String(j.generation),A.pop.textContent=String(j.population),requestAnimationFrame(Yt)}It(),R(!0),requestAnimationFrame(Yt);