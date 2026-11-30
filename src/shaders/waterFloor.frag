// The bed under shallow water: rounded pebbles seen through a moving surface,
// with animated caustic lines. Opaque; the surface layer goes on top.
uniform float uTime;
uniform float uLoop;
uniform vec2 uSize;
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uLight;
uniform float uPebbleScale;
uniform float uCaustic;
uniform float uCausticCycles;

varying vec2 vUv;

void main() {
  vec2 p = vUv * uSize;
  float ph = TAU * uTime / uLoop;

  // refraction wobble (integer cycles per loop)
  vec2 wob = 0.05 * vec2(
    sin(p.y * 2.7 + ph * 3.0) + sin(p.x * 1.9 - ph * 4.0),
    cos(p.x * 2.3 + ph * 5.0) + sin(p.y * 1.6 + ph * 2.0));

  vec3 v = voronoi((p + wob) * uPebbleScale, 0.0);
  float edge = smoothstep(0.03, 0.16, v.y);
  vec3 stone = mix(uMid, uLight, 0.2 + 0.55 * v.z);
  stone = mix(stone, uLight, (1.0 - smoothstep(0.0, 0.55, v.x)) * 0.3);
  vec3 col = mix(uDeep, stone, edge);

  vec3 c1 = voronoi(p * 1.25 + wob * 3.0, ph * uCausticCycles);
  vec3 c2 = voronoi(p * 2.0 + 4.0 - wob * 2.0, -ph * uCausticCycles + 1.0);
  float caus = max(1.0 - smoothstep(0.0, 0.07, c1.y), (1.0 - smoothstep(0.0, 0.05, c2.y)) * 0.55);
  col = mix(col, vec3(0.96, 1.0, 0.98), caus * uCaustic);

  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
