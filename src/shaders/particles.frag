uniform vec3 uColor;
uniform float uOpacity;
uniform float uRing;

varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float disc = 1.0 - smoothstep(0.32, 0.5, d);
  float ring = smoothstep(0.28, 0.38, d) * (1.0 - smoothstep(0.42, 0.5, d)) + (1.0 - smoothstep(0.0, 0.12, length(gl_PointCoord - vec2(0.38, 0.36)))) * 0.8;
  float a = mix(disc, ring, uRing) * vAlpha * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}
