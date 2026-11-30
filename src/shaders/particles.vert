// Stateless particles: each point's position is a closed-form function of
// (seed, time). Lifetime = uLoop / uCycles, so the system loops exactly.
attribute vec4 aSeed;

uniform float uTime;
uniform float uLoop;
uniform float uCycles;
uniform vec3 uOrigin;
uniform vec3 uSpread;
uniform vec3 uVel;
uniform vec3 uVelJitter;
uniform vec3 uGravity;
uniform float uSize;
uniform float uPixelScale;
uniform float uMinY;
uniform float uWobble;

varying float vAlpha;

void main() {
  float age = fract(uTime * uCycles / uLoop + aSeed.x);
  float life = uLoop / uCycles;
  float ta = age * life;
  vec3 r = aSeed.yzw * 2.0 - 1.0;
  vec3 r2 = fract(aSeed.wyz * 7.31 + aSeed.zwy * 3.17) * 2.0 - 1.0;

  vec3 pos = uOrigin + uSpread * r + (uVel + uVelJitter * r2) * ta + 0.5 * uGravity * ta * ta;
  pos.x += uWobble * sin(ta * 9.0 + aSeed.y * 6.28);
  pos.z += uWobble * cos(ta * 7.0 + aSeed.z * 6.28);

  vAlpha = sin(age * 3.14159) * step(uMinY, pos.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = uSize * uPixelScale * (1.0 - age * 0.45) * (0.55 + 0.45 * aSeed.z);
}
