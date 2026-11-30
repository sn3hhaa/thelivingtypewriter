// Written by gemini-4-carbon via GMI Cloud — scripts/gmi/responses/2026-11-30T15-37-35-720Z-17-waterfall.md
uniform float uTime;
uniform float uLoop;
uniform float uCycles;
uniform float uRep;
uniform float uOpacity;
uniform float uFoamTop;
uniform float uFoamBottom;
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uLight;
uniform vec3 uFoam;

varying vec2 vUv;

#define TAU 6.28318530718

// External helper from common.glsl assumed: float fbm(vec3 p)

void main() {
  // Y acceleration for falling water
  float yw = pow(vUv.y, 0.7);
  
  // Cylinder trick: time and uv mapping create a continuous downward flow
  float th = TAU * (yw * uRep - (uTime * uCycles / uLoop));
  
  // Noise for streaks: high ACROSS frequency (vUv.x * 14.0)
  // Low ALONG frequency (sin/cos of th) ensures stability and seamless loop
  float n1 = fbm(vec3(vUv.x * 14.0, cos(th) * 0.18, sin(th) * 0.18));
  float n2 = fbm(vec3(vUv.x * 31.0, cos(th) * 0.12, sin(th) * 0.12));
  
  // Streak generation
  float streak = smoothstep(0.62, 0.72, n1);
  streak += 0.5 * smoothstep(0.68, 0.78, n2);
  
  // Coloring: cylindrical shading across X
  float xShade = sin(vUv.x * 3.14159);
  vec3 col = mix(uDeep, uLight, xShade * 0.5);
  col = mix(col, uMid, 0.3);
  
  // Apply white streaks
  col = mix(col, uFoam, clamp(streak * 0.85, 0.0, 1.0));
  
  // Foam bands
  float topFoam = smoothstep(uFoamTop + 0.1, uFoamTop, vUv.y);
  float botFoam = smoothstep(1.0 - uFoamBottom - 0.1, 1.0 - uFoamBottom, vUv.y);
  col = mix(col, uFoam, topFoam * 0.9 + botFoam * 0.95);
  
  // Alpha edge masking
  float edgeMask = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);
  
  gl_FragColor = vec4(col, uOpacity * edgeMask);
  #include <colorspace_fragment>
}
