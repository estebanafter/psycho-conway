(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){if(!Number.isInteger(e)||!Number.isInteger(t)||e<=0||t<=0)throw RangeError(`Invalid grid size ${e}x${t}`);return{width:e,height:t,cells:new Uint8Array(e*t)}}function t(e,t){return(e%t+t)%t}function n(e,n,r){return t(r,e.height)*e.width+t(n,e.width)}function r(e,t,r,i){e.cells[n(e,t,r)]=+!!i}function i(t,n=e(t.width,t.height)){let{width:r,height:i,cells:a}=t;if(n.width!==r||n.height!==i)throw RangeError(`Output grid size mismatch`);if(n===t)throw Error(`step() cannot write in place`);let o=n.cells;for(let e=0;e<i;e++){let t=(e===0?i-1:e-1)*r,n=e*r,s=(e===i-1?0:e+1)*r;for(let e=0;e<r;e++){let i=e===0?r-1:e-1,c=e===r-1?0:e+1,l=a[t+i]+a[t+e]+a[t+c]+a[n+i]+a[n+c]+a[s+i]+a[s+e]+a[s+c],u=a[n+e];o[n+e]=+(l===3||u===1&&l===2)}}return n}function a(e){e.cells.fill(0)}function o(e,t=.25,n=Math.random){let{cells:r}=e;for(let e=0;e<r.length;e++)r[e]=+(n()<t)}function s(e,t,n,i){for(let[a,o]of t)r(e,a+n,o+i,!0)}function c(e){let t=0;for(let n=0;n<e.cells.length;n++)t+=e.cells[n];return t}var l=255;function u(e){return e>0?Math.min(l,Math.max(1,Math.round(l/e))):l}var d=class t{width;height;grid;back;ages;trails;generation=0;trailDecay;constructor(t,n,r={}){this.width=t,this.height=n,this.grid=e(t,n),this.back=e(t,n),this.ages=new Uint8Array(t*n),this.trails=new Uint8Array(t*n),this.trailDecay=r.trailDecay??u(80)}get population(){return c(this.grid)}tick(){let e=i(this.grid,this.back);this.back=this.grid,this.grid=e,this.generation++,this.syncMetadata()}paint(e,t,r){let i=n(this.grid,e,t);this.grid.cells[i]=+!!r,this.ages[i]=+!!r,r&&(this.trails[i]=l)}randomize(e=.25,t){o(this.grid,e,t),this.resetMetadata()}stamp(e,t,r){s(this.grid,e,t,r);for(let[i,a]of e){let e=n(this.grid,i+t,a+r);this.ages[e]=1,this.trails[e]=l}}resized(e,n){let r=new t(e,n,{trailDecay:this.trailDecay}),i=Math.floor((e-this.width)/2),a=Math.floor((n-this.height)/2);for(let t=0;t<this.height;t++){let o=t+a;if(!(o<0||o>=n))for(let n=0;n<this.width;n++){let a=n+i;if(a<0||a>=e)continue;let s=t*this.width+n,c=o*e+a;r.grid.cells[c]=this.grid.cells[s],r.ages[c]=this.ages[s],r.trails[c]=this.trails[s]}}return r.generation=this.generation,r}clear(){a(this.grid),this.ages.fill(0),this.trails.fill(0),this.generation=0}resetMetadata(){let{cells:e}=this.grid;for(let t=0;t<e.length;t++)this.ages[t]=e[t],this.trails[t]=e[t]?l:this.trails[t];this.generation=0}syncMetadata(){let{cells:e}=this.grid,{ages:t,trails:n,trailDecay:r}=this;for(let i=0;i<e.length;i++)e[i]?(t[i]=t[i]<l?t[i]+1:l,n[i]=l):(t[i]=0,n[i]=n[i]>r?n[i]-r:0)}};function ee(e){let t=[];return e.split(`
`).forEach((e,n)=>{[...e].forEach((e,r)=>{(e===`O`||e===`*`)&&t.push([r,n])})}),t}function f(e,t){let n=ee(t.trim());return{name:e,width:Math.max(...n.map(([e])=>e))+1,height:Math.max(...n.map(([,e])=>e))+1,cells:n}}var p={glider:f(`Planeador`,`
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
}`,oe=class{canvas;gl;cells;bright;blur;composite;stateTex;stateBytes;gridW=0;gridH=0;hdrFormat;scene;half;quarter;constructor(e,t,n){this.canvas=e;let r=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!r)throw Error(`WebGL2 no está disponible en este navegador.`);this.gl=r;let i=r.getExtension(`EXT_color_buffer_float`)||r.getExtension(`EXT_color_buffer_half_float`);this.hdrFormat=i?{internal:r.RGBA16F,type:r.HALF_FLOAT}:{internal:r.RGBA8,type:r.UNSIGNED_BYTE};let a=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.cells=this.createProgram(ne,[`uState`,`uGrid`,`uResolution`,`uTime`,`uHover`,`uView`]),this.bright=this.createProgram(re,[`uSrc`]),this.blur=this.createProgram(ie,[`uSrc`,`uDir`]),this.composite=this.createProgram(ae,[`uScene`,`uBloomA`,`uBloomB`,`uResolution`,`uTime`,`uDread`]),this.stateTex=r.createTexture(),this.setGrid(t,n),this.resize()}setGrid(e,t){let{gl:n}=this;this.gridW=e,this.gridH=t,this.stateBytes=new Uint8Array(e*t*2),n.bindTexture(n.TEXTURE_2D,this.stateTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.texImage2D(n.TEXTURE_2D,0,n.RG8,e,t,0,n.RG,n.UNSIGNED_BYTE,this.stateBytes),this.setFilter(n.NEAREST)}resize(){let e=Math.min(window.devicePixelRatio||1,2),t=Math.max(1,Math.floor(this.canvas.clientWidth*e)),n=Math.max(1,Math.floor(this.canvas.clientHeight*e));if(this.canvas.width=t,this.canvas.height=n,this.scene)for(let e of[this.scene,...this.half,...this.quarter])this.deleteTarget(e);this.scene=this.createTarget(t,n),this.half=[this.createTarget(t>>1,n>>1),this.createTarget(t>>1,n>>1)],this.quarter=[this.createTarget(t>>2,n>>2),this.createTarget(t>>2,n>>2)]}render(e){let{gl:t}=this,n=this.stateBytes;for(let t=0,r=0;t<e.ages.length;t++,r+=2)n[r]=e.ages[t],n[r+1]=e.trails[t];t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.stateTex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.gridW,this.gridH,t.RG,t.UNSIGNED_BYTE,n),this.use(this.cells,this.scene),t.uniform1i(this.cells.uniforms.uState,0),t.uniform2f(this.cells.uniforms.uGrid,this.gridW,this.gridH),t.uniform2f(this.cells.uniforms.uResolution,this.scene.width,this.scene.height),t.uniform1f(this.cells.uniforms.uTime,e.time);let r=e.hover??[-1,-1];t.uniform2f(this.cells.uniforms.uHover,r[0],r[1]),t.uniform3f(this.cells.uniforms.uView,e.camera.zoom,e.camera.cx,e.camera.cy),this.draw(),this.use(this.bright,this.half[0]),this.bindTex(0,this.scene.tex),t.uniform1i(this.bright.uniforms.uSrc,0),this.draw(),this.blurPair(this.half,this.half[0].tex),this.blurPair(this.quarter,this.half[0].tex),this.use(this.composite,null),this.bindTex(0,this.scene.tex),this.bindTex(1,this.half[0].tex),this.bindTex(2,this.quarter[0].tex);let i=this.composite.uniforms;t.uniform1i(i.uScene,0),t.uniform1i(i.uBloomA,1),t.uniform1i(i.uBloomB,2),t.uniform2f(i.uResolution,this.canvas.width,this.canvas.height),t.uniform1f(i.uTime,e.time),t.uniform1f(i.uDread,e.dread),this.draw()}blurPair(e,t){let{gl:n}=this,[r,i]=e;this.use(this.blur,i),this.bindTex(0,t),n.uniform1i(this.blur.uniforms.uSrc,0),n.uniform2f(this.blur.uniforms.uDir,1/i.width,0),this.draw(),this.use(this.blur,r),this.bindTex(0,i.tex),n.uniform2f(this.blur.uniforms.uDir,0,1/r.height),this.draw()}use(e,t){let{gl:n}=this;n.useProgram(e.program),n.bindFramebuffer(n.FRAMEBUFFER,t?t.fbo:null),n.viewport(0,0,t?t.width:this.canvas.width,t?t.height:this.canvas.height)}bindTex(e,t){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D,t)}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}setFilter(e){let{gl:t}=this;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}deleteTarget(e){this.gl.deleteFramebuffer(e.fbo),this.gl.deleteTexture(e.tex)}createTarget(e,t){let{gl:n}=this,r=Math.max(1,e),i=Math.max(1,t),a=n.createTexture();n.bindTexture(n.TEXTURE_2D,a),n.texImage2D(n.TEXTURE_2D,0,this.hdrFormat.internal,r,i,0,n.RGBA,this.hdrFormat.type,null),this.setFilter(n.LINEAR);let o=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),{fbo:o,tex:a,width:r,height:i}}createProgram(e,t){let{gl:n}=this,r=n.createProgram();if(n.attachShader(r,this.compile(n.VERTEX_SHADER,te)),n.attachShader(r,this.compile(n.FRAGMENT_SHADER,e)),n.bindAttribLocation(r,0,`aPos`),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(`Program link failed: ${n.getProgramInfoLog(r)}`);n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let i={};for(let e of t)i[e]=n.getUniformLocation(r,e);return{program:r,uniforms:i}}compile(e,t){let{gl:n}=this,r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(`Shader compile failed: ${n.getShaderInfoLog(r)}`);return r}},se=4.5;function m(e,t){let n=Math.max(1,e),r=Math.max(1,t),i=Math.max(1,Math.min(320,Math.floor(n/(Math.min(n,r)<700?7:se)))),a=n/i;return{cols:i,rows:Math.max(1,Math.round(r/a))}}var h=Object.freeze({zoom:1,cx:.5,cy:.5});function g(e){let t=e.canvasW/e.canvasH,n=e.gridW/e.gridH;return t>n?[t/n,1]:[1,n/t]}function ce(e,t,n,r=h){let[i,a]=g(n),o=(e/n.canvasW-.5)*i,s=(t/n.canvasH-.5)*a;return[o/r.zoom+r.cx,s/r.zoom+r.cy]}function le(e,t,n,r,i,a,o=h){let[s,c]=ce(e,t,{canvasW:n,canvasH:r,gridW:i,gridH:a},o);return s<0||s>=1||c<0||c>=1?null:[Math.floor(s*i),Math.floor(c*a)]}function _(e,t,n){return Math.min(n,Math.max(t,e))}function v(e){let t=_(e.zoom,1,16),n=.5/t;return{zoom:t,cx:_(e.cx,n,1-n),cy:_(e.cy,n,1-n)}}function y(e,t,n,r,i){let a=_(e.zoom*r,1,16),[o,s]=ce(t,n,i,e),[c,l]=g(i),u=(t/i.canvasW-.5)*c,d=(n/i.canvasH-.5)*l;return v({zoom:a,cx:o-u/a,cy:s-d/a})}function b(e,t,n,r){let[i,a]=g(r);return v({zoom:e.zoom,cx:e.cx-t/r.canvasW*i/e.zoom,cy:e.cy-n/r.canvasH*a/e.zoom})}var x=1.6,ue=`(max-width: 640px)`;function S(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t}var C=S(`stage`),w={play:S(`play`),step:S(`step`),random:S(`random`),clear:S(`clear`),speed:S(`speed`),speedOut:S(`speed-out`),persistence:S(`persistence`),persistenceOut:S(`persistence-out`),tool:S(`tool`),panel:S(`panel`),panelToggle:S(`panel-toggle`),zoomIn:S(`zoom-in`),zoomOut:S(`zoom-out`),zoomReset:S(`zoom-reset`),zoomOutput:S(`zoom-level`),gen:S(`gen`),pop:S(`pop`),fps:S(`fps`)};w.persistence.value=`80`,w.persistenceOut.textContent=w.persistence.value;var T=m(window.innerWidth,window.innerHeight),E=new d(T.cols,T.rows,{trailDecay:u(80)}),D={...h},O;try{O=new oe(C,E.width,E.height)}catch(e){let t=S(`fatal`);throw t.hidden=!1,t.textContent=`El vacío no pudo abrirse: ${e.message}`,e}var k=!0,de=Number(w.speed.value),A=0,j=null,M=0;function N(e){k=e,w.play.textContent=k?`❚❚ Pausar`:`▶ Iniciar`,w.play.setAttribute(`aria-pressed`,String(k))}function P(){let e=E.population;E.tick();let t=Math.abs(E.population-e)/(E.width*E.height*.004);M=Math.min(1,M*.9+t*.1)}function F(){E.randomize(.2),M=1}w.play.addEventListener(`click`,()=>N(!k)),w.step.addEventListener(`click`,()=>{N(!1),P()}),w.random.addEventListener(`click`,F),w.clear.addEventListener(`click`,()=>{E.clear(),M=.6}),w.speed.addEventListener(`input`,()=>{de=Number(w.speed.value),w.speedOut.textContent=w.speed.value}),w.persistence.addEventListener(`input`,()=>{E.trailDecay=u(Number(w.persistence.value)),w.persistenceOut.textContent=w.persistence.value});function I(e){w.panel.classList.toggle(`collapsed`,!e),w.panelToggle.setAttribute(`aria-expanded`,String(e)),w.panelToggle.textContent=e?`✕ Cerrar`:`☰ Controles`}w.panelToggle.addEventListener(`click`,()=>I(w.panel.classList.contains(`collapsed`))),I(!window.matchMedia(ue).matches);function L(){let e=C.getBoundingClientRect();return{canvasW:e.width,canvasH:e.height,gridW:E.width,gridH:E.height}}function R(e){D=e,w.zoomOutput.textContent=`${D.zoom.toFixed(+(D.zoom<10))}×`,w.zoomOut.disabled=D.zoom<=1}function z(e){let t=L();R(y(D,t.canvasW/2,t.canvasH/2,e,t))}w.zoomIn.addEventListener(`click`,()=>z(x)),w.zoomOut.addEventListener(`click`,()=>z(1/x)),w.zoomReset.addEventListener(`click`,()=>R({...h})),R(D),C.addEventListener(`wheel`,e=>{e.preventDefault();let t=C.getBoundingClientRect(),n=Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015));R(y(D,e.clientX-t.left,e.clientY-t.top,n,L()))},{passive:!1}),window.addEventListener(`keydown`,e=>{if(!(e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement))switch(e.key.toLowerCase()){case` `:e.preventDefault(),N(!k);break;case`n`:N(!1),P();break;case`r`:F();break;case`c`:E.clear();break;case`+`:case`=`:z(x);break;case`-`:z(1/x);break;case`0`:R({...h})}});var B=null,V=null;function H(e){let t=C.getBoundingClientRect();return le(e.clientX-t.left,e.clientY-t.top,t.width,t.height,E.width,E.height,D)}function fe(e,t,n){let[r,i]=e,[a,o]=t,s=Math.abs(a-r),c=r<a?1:-1,l=-Math.abs(o-i),u=i<o?1:-1,d=s+l;for(;E.paint(r,i,n),r!==a||i!==o;){let e=2*d;e>=l&&(d+=l,r+=c),e<=s&&(d+=s,i+=u)}}var U=new Map,W=!1,G=null;function K(e){let t=C.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function q(){let[e,t]=[...U.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,dist:Math.hypot(e.x-t.x,e.y-t.y)}}function J(){B=null,V=null}C.addEventListener(`contextmenu`,e=>e.preventDefault()),C.addEventListener(`pointerdown`,e=>{if(C.setPointerCapture(e.pointerId),U.set(e.pointerId,K(e)),U.size>=2){J(),W=!1,G=q();return}let t=w.tool.value;if(e.button===1||t===`pan`){e.preventDefault(),W=!0;return}let n=H(e);if(n){if(e.button===0&&t in p){let e=p[t];E.stamp(e.cells,n[0]-(e.width>>1),n[1]-(e.height>>1))}else B=e.button!==2&&t!==`erase`,E.paint(n[0],n[1],B),V=n}}),C.addEventListener(`pointermove`,e=>{let t=U.get(e.pointerId),n=K(e);if(t&&U.set(e.pointerId,n),j=e.pointerType===`mouse`?H(e):null,G&&U.size>=2){let e=q(),t=L(),n=y(D,e.x,e.y,G.dist>0?e.dist/G.dist:1,t);n=b(n,e.x-G.x,e.y-G.y,t),R(n),G=e;return}if(W&&t){R(b(D,n.x-t.x,n.y-t.y,L()));return}let r=H(e);B!==null&&r&&(fe(V??r,r,B),V=r)});function Y(e){U.delete(e.pointerId),U.size<2&&(G=null),U.size===0&&(W=!1,J())}C.addEventListener(`pointerup`,Y),C.addEventListener(`pointercancel`,Y),C.addEventListener(`pointerleave`,()=>{j=null});var X=0;function pe(){O.resize();let{cols:e,rows:t}=m(window.innerWidth,window.innerHeight);(e!==E.width||t!==E.height)&&(E=E.resized(e,t),O.setGrid(e,t),j=null,J(),R({...h}))}window.addEventListener(`resize`,()=>{O.resize(),window.clearTimeout(X),X=window.setTimeout(pe,150)});var Z=performance.now(),Q=0,$=Z,me=Z;function he(e){let t=Math.min(.25,(e-Z)/1e3);if(Z=e,k){A+=t*de;let e=0;for(;A>=1&&e<4;)P(),--A,e++;e===4&&(A=0)}M*=.985,O.render({ages:E.ages,trails:E.trails,time:(e-me)/1e3,hover:j,dread:M,camera:D}),Q++,e-$>=500&&(w.fps.textContent=String(Math.round(Q*1e3/(e-$))),Q=0,$=e),w.gen.textContent=String(E.generation),w.pop.textContent=String(E.population),requestAnimationFrame(he)}F(),N(!0),requestAnimationFrame(he);