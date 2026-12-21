import type { Edge, Scene } from "./mesh";

const arch: [Edge, Edge] = [
  [
    626, 535,
    509, 328, 692, 150, 958, 227,
    1224, 304, 1378, 500, 1276, 661,
    1225, 742, 1100, 756, 1008, 820,
    916, 884, 839, 980, 568, 1041,
  ],
  [
    626, 535,
    311, 203, 200, -57, 224, -371,
    248, -685, 2186, -338, 1750, 600,
    1532, 1069, 1388, 772, 1368, 962,
    1348, 1152, 1322, 1190, 1240, 1250,
  ],
];

const face: [Edge, Edge] = [
  [
    866, 176,
    770, 262, 790, 357, 916, 442,
    1042, 527, 1246, 585, 1378, 634,
    1510, 683, 1676, 734, 1780, 885,
  ],
  [
    805, 138,
    545, 275, 527, 479, 715, 643,
    903, 807, 1088, 840, 1199, 903,
    1310, 966, 1424, 1064, 1460, 1170,
  ],
];

export const loop: Scene = {
  // Draw back to front so the left fold wraps over the near side of the loop.
  patches: [
    { edges: arch, face: 0, start: 1 },
    { edges: face, face: 1 },
    { edges: arch, face: 0, end: 1 },
  ],
  lighting: `
  if (face > .5) {
    shine = 1.1 * softbox((x - 973. - .57 * (y - 565.)) / 100., (y - 540.) / 200.)
          + 1.08 * softbox((x - 1365. - .65 * (y - 710.)) / 103., (y - 691.) / 167.)
          + .71 * softbox((x - 1110. + .6 * (y - 855.)) / 108., (y - 875.) / 107.)
          + .28 * softbox((x - 685.) / 88., (y - 545.) / 150.);
  } else {
    shine = 1.08 * softbox((x - 490. - 1.12 * (y - 158.)) / 142., (y - 168.) / 116.)
          + .52 * softbox(v / .052, (point.y - 420.) / 80.)
          + .77 * softbox((x - 620. + .23 * (y - 315.)) / 65., (y - 313.) / 148.)
          + 1.32 * softbox((x - 970. + 1.92 * (y - 76.)) / 137., (y - 83.) / 108.)
          + .91 * softbox((x - 1353. + 1.01 * (y - 352.)) / 133., (y - 347.) / 167.)
          + 1.12 * softbox((x - 1482. + 1.3 * (y - 566.)) / 170., (y - 572.) / 84.)
          + .88 * softbox((x - 1010. + .66 * (y - 944.)) / 146., (y - 990.) / 109.);
  }`,
  ridges: `
  float fold = (1. - smoothstep(710., 1420., point.x)) * (1. - smoothstep(120., 535., point.y));
  float arch = 51. * (v + .71 * v * (1. - v) * fold);
  float front = 34. * (v + .035 * sin(6.2831853 * v));
  float ridge = mix(arch, front, face);`,
  shadows: `
  float interior = smoothstep(169., 500., point.y + .12 * (point.x - 805.));
  float shadow = smoothstep(-4., 96., point.y - 819. - (point.x - 1000.) * .44);
  float ambient = mix(1., .16 + .84 * shadow, smoothstep(719., 805., point.y));
  value *= mix(ambient, .2 + .8 * interior, face);
  value *= 1. - .33 * smoothstep(.87, 1., v);
  float crease = smoothstep(245., 488., point.y) * (1. - smoothstep(630., 740., point.x));
  value *= 1. - .52 * smoothstep(.02, .74, v) * (1. - face) * crease;`,
};
