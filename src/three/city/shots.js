// The ride. Each stop has a camera (p looks at l), the side its card sits on, and where the cab waits.
// Between stops with `drive` the camera follows the cab; otherwise it flies through the `via` points.
// sky: 0 sunset, 1 dusk, 2 night, 3 sunrise. North is -z. Cross streets sit on every multiple of 60.
export const WIN_ORDER = ['astro', 'docuflow', 'specter', 'ally', 'transit', 'wound', 'dolmen', 'pod'] // oldest first
export const GAP = 90
export const BOARD_Z = WIN_ORDER.map((_, i) => 20 - i * GAP)
export const boardSide = (i) => (i % 2 ? -1 : 1)
export const SIGNS_Z = -730, PLAZA_Z = -870, TOWER = { x: -42, z: -1290 }, PARK = -840 // PARK shifts the whole square
export const WORK_Z = [-1000, -1060, -1120, -1180]
const q = (x, y, z) => [x, y, z + PARK]

const board = (id, z, s, sky) => ({ id, p: [-4.5 * s, 7.6, z + 10.8], l: [11.5 * s, 8.95, z], back: 8, side: s > 0 ? 'left' : 'right', sky, cab: z + 3, drive: true })
export const stops = [
  { id: 'hello', p: [46, 26, 446], l: [22, 58, 60], side: 'left', sky: 0, cab: 404, drive: true, out: 95 },
  { id: 'about', p: [6.4, 6.4, 238], l: [2, 21, 110], side: 'right', sky: 0.3, cab: 224, drive: true },
  ...WIN_ORDER.map((id, i) => board(`win-${id}`, BOARD_Z[i], boardSide(i), 0.85 + i * 0.07)),
  { id: 'skills', p: [0, 3.4, -706], l: [0, 21, -756], side: 'left', sky: 1.45, cab: -720, drive: true },
  { id: 'dolmen', p: [-22, 38, -822], l: [-55, 1, -872], side: 'right', sky: 1.6, cab: -842, drive: true, near: 58, out: 48 },
  board('preppilot', WORK_Z[0], 1, 1.7),
  board('cartblanche', WORK_Z[1], -1, 1.75),
  board('triton', WORK_Z[2], 1, 1.8),
  board('more', WORK_Z[3], -1, 1.85),
  { id: 'optum', p: [15, 46, -1244], l: [-30, 54, -1290], side: 'left', sky: 2, cab: -1258, near: 62 },
  { id: 'research', p: [32, 98, -1272], l: [-32, 102, -1292], side: 'right', sky: 2.05, cab: -1258 },
  { id: 'founder', p: [16, 146, -1342], l: [-36, 142, -1290], side: 'left', sky: 2.1, cab: -1258, via: [[q(12, 112, -545), q(0, 26, -640)], [q(3, 34, -548), q(0, 6, -640)]] },
  { id: 'awards', p: q(0, 5.2, -561), l: q(0, 5.2, -620), side: 'left', sky: 2.2, cab: -1378 },
  { id: 'nyu', p: q(0, 6.4, -613), l: q(0, 13, -652), side: 'right', sky: 2.3, cab: -1378, via: [[q(0, 4.6, -638), q(0, 7, -680)]] },
  { id: 'leadership', p: q(0, 5.4, -660.5), l: q(0, 6, -692), side: 'left', sky: 2.4, cab: -1378, via: [[q(0, 17, -690), q(0, 8, -734)]] },
  { id: 'writing', p: q(0, 6.4, -708), l: q(0, 6.2, -742), side: 'right', sky: 2.6, cab: -1378, via: [[q(26, 48, -772), q(0, 40, -600)]] },
  { id: 'contact', p: q(-34, 130, -806), l: q(-128, 124, -440), side: 'left', sky: 3, cab: -1378 },
]
