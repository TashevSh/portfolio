import type { Scene } from "./mesh";

export function vertex(scene: Scene) {
  return `#version 300 es
layout(location = 0) in vec4 profile;
uniform float elapsed;
uniform vec2 pointer;
out vec2 point;
out float v;
out float shine;
flat out float face;

float softbox(float x, float y) {
  return exp(-x*x - y*y);
}

void main() {
  point = profile.xy;
  v = profile.z;
  face = profile.w;
  vec2 uv = point / vec2(1580., 996.);
  float cycle = elapsed * .41;
  float wave = sin(cycle + uv.x * 5.3 + uv.y * 3.2);
  float turn = cos(uv.y * 7.9 - uv.x * 3.8 - cycle);
  float x = point.x + pointer.x * 92. + sin(cycle) * 34. + 11. * turn;
  float y = point.y + pointer.y * 43. + 15. * wave;
${scene.lighting}
  uv += vec2(wave * .012 + turn * .006, turn * .014 - wave * .009);
  uv += pointer * vec2(.021, .026);
  gl_Position = vec4(uv.x * 2. - 1., 1. - uv.y * 2., 0., 1.);
}`;
}

export function fragment(scene: Scene) {
  return `#version 300 es
precision highp float;
in vec2 point;
in float shine;
in float v;
flat in float face;
out vec4 color;

// Integral of a repeating parabolic highlight, normalized to one per period.
float integrated(float phase, float radius) {
  return floor(phase + .5) + smoothstep(-radius, radius, fract(phase + .5) - .5);
}

// Average over a screen pixel, converging to the mean on subpixel ridges.
float lobe(float phase, float radius, float footprint) {
  float a = integrated(phase - footprint * .5, radius);
  float b = integrated(phase + footprint * .5, radius);
  return mix((b - a) / footprint, 1., smoothstep(.25, .68, footprint)) * (radius / .75);
}

void main() {
${scene.ridges}
  // Keep the narrow specular peak inside the silhouette at both edges.
  float phase = ridge - .28;
  float width = max(.001, length(vec2(dFdx(phase), dFdy(phase))));
  float light = min(1.2, shine);
  float bevel = lobe(phase + .108, .435, width);
  float spec = lobe(phase, .084, width);
  float rim = lobe(phase - .098, .103, width);
  float value = .038 + .21 * light * light + bevel * (.078 + light * .43)
              + spec * (.36 + light * .22) + rim * (.06 + .15 * light);

${scene.shadows}
  color = vec4(vec3(value) * vec3(.995, .994, 1.022), 1.);
}`;
}
