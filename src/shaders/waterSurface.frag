// Transparent moving water surface: flow-advected streaks (two-phase flowmap,
// seamless because the phase period divides the loop), sparkles, expanding
// ripple rings around impact points, and noisy white foam.
uniform float uTime;
uniform float uLoop;
uniform float uOpacity;
uniform float uFlowCycles;
uniform float uStreak;
uniform float uGlint;
uniform float uRippleCycles;
uniform vec2 uSize;
uniform vec2 uFlow;
uniform vec3 uTint;
uniform vec3 uLight;
uniform vec3 uFoam;
uniform vec4 uRipples[4]; // xy centre, z wavelength, w strength
uniform int uRippleCount;
uniform vec4 uFoams[4];   // xy centre, z radius, w strength
uniform int uFoamCount;
uniform float uEdgeFoam;  // foam along the uv border (0 = none)

varying vec2 vUv;

float streaks(vec2 p, vec2 dir) {
  vec2 q = vec2(dot(p, vec2(-dir.y, dir.x)), dot(p, dir));
  return fbm(vec3(q.x * 2.4, q.y * 0.6, 1.7));
}

void main() {
  vec2 p = vUv * uSize;
  float ph = TAU * uTime / uLoop;
  float flowLen = length(uFlow);
  vec2 dir = flowLen > 1e-4 ? uFlow / flowLen : vec2(0.0, 1.0);

  // two-phase flow advection
  float T = uLoop / uFlowCycles;
  float f0 = fract(uTime / T);
  float f1 = fract(uTime / T + 0.5);
  float wA = 1.0 - abs(2.0 * f0 - 1.0);
  vec2 pA = p - uFlow * f0 * T;
  vec2 pB = p - uFlow * f1 * T + vec2(3.7, 1.3);
  float s = mix(streaks(pB, dir), streaks(pA, dir), wA);
  float streak = smoothstep(0.5, 0.78, s) * uStreak;

  float g = mix(vnoise(vec3(pB * 6.5, 9.0)), vnoise(vec3(pA * 6.5, 2.0)), wA);
  float glint = smoothstep(0.8, 0.92, g) * uGlint;

  float ring = 0.0;
  for (int i = 0; i < 4; i++) {
    if (i >= uRippleCount) break;
    vec4 r = uRipples[i];
    float d = length(p - r.xy);
    float w = sin(TAU * d / r.z - ph * uRippleCycles);
    ring += smoothstep(0.7, 1.0, w) * r.w * exp(-d * 1.3) * smoothstep(0.05, 0.25, d);
  }

  float foam = 0.0;
  vec2 orbit = vec2(cos(ph * 2.0), sin(ph * 2.0)) * 0.45;
  for (int i = 0; i < 4; i++) {
    if (i >= uFoamCount) break;
    vec4 f = uFoams[i];
    float d = length(p - f.xy);
    float n = fbm(vec3(p * 4.0 + orbit, sin(ph) * 0.6));
    float m = 1.0 - smoothstep(f.z * 0.25, f.z, d);
    foam = max(foam, smoothstep(0.3, 0.55, n * m * 1.5) * f.w);
  }
  if (uEdgeFoam > 0.0) {
    float e = min(min(vUv.x, 1.0 - vUv.x) * uSize.x, min(vUv.y, 1.0 - vUv.y) * uSize.y);
    float n = vnoise(vec3(p * 5.0 + orbit, 3.0));
    foam = max(foam, (1.0 - smoothstep(0.0, 0.12 + 0.1 * n, e)) * uEdgeFoam);
  }

  vec3 col = uTint;
  col = mix(col, uLight, clamp(streak * 0.65 + ring * 0.8, 0.0, 1.0));
  col = mix(col, vec3(1.0), glint);
  col = mix(col, uFoam, foam);
  float a = clamp(uOpacity + streak * 0.25 + ring * 0.35 + glint * 0.6 + foam, 0.0, 1.0);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
