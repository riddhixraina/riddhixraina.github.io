import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group,
  InstancedBufferAttribute, InstancedMesh, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, Path, PlaneGeometry, Points, PointsMaterial, Shape, SphereGeometry, SRGBColorSpace, TextureLoader, TubeGeometry, Vector3,
} from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { buildingMaterial, glassMaterial, hazy } from './materials'
import { BOARD_Z, boardSide, GAP, PARK, PLAZA_Z, SIGNS_Z, TOWER, WORK_Z } from './shots'

export function random(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const o = new Object3D()
const box = (w, h, d, x = 0, y = 0, z = 0) => new BoxGeometry(w, h, d).translate(x, y, z)
const paint = (g, hex) => { const c = new Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g }
const plain = (g) => { g.deleteAttribute('uv'); return g }

/* ---------- buildings ---------- */
const LAND = { west: -520, east: 1100 }
// Landmarks stand on cleared lots: x, z and half width
const WTC = [-128, -92, 24], WOOL = [-74, -30, 17], CHRYSLER = [96, -1170, 17], BOFA = [-150, -1470, 24], LIFE = [118, -930, 16], PARK432 = [176, -1410, 11], GE = [78, -1470, 24]
const clear = [[-102, -14, PLAZA_Z - 30, PLAZA_Z + 30], [-62, -14, PLAZA_Z + 28, PLAZA_Z + 84], [-68, -14, TOWER.z - 30, TOWER.z + 30], [-78, 78, PARK - 794, PARK - 545], ...[WTC, WOOL, CHRYSLER, BOFA, LIFE, PARK432, GE].map(([x, z, r]) => [x - r, x + r, z - r, z + r])]
const brick = ['#7d4b3d', '#8a5a47', '#6b443c', '#94694f', '#5f4139', '#7b5a4c'], pale = ['#b3a48f', '#a2968a', '#c0b09a', '#8f867f', '#a89a88'], glassy = ['#27303f', '#2b3442', '#323844']

export function buildings(low) {
  const rnd = random(11), list = [], tanks = [], any = (a) => a[(rnd() * a.length) | 0]
  const add = (x, y, z, w, h, d, seed, style, color, flood = 0) => list.push([x, y + h / 2, z, w, h, d, seed, style, color, flood])
  // Pick a type of building and stack it the way New York's setback law did
  const raise = (x, z, w, d, h, inner) => {
    const seed = rnd(), t = rnd(), tall = h > 58, style = tall ? (t < 0.4 ? 3 : t < 0.74 ? 1 : t < 0.88 ? 2 : 0) : t < 0.6 ? 0 : t < 0.8 ? 3 : t < 0.92 ? 2 : 1, color = style === 1 ? any(glassy) : style === 0 ? any(rnd() > 0.35 ? brick : pale) : any(pale), flood = tall && style === 3 && rnd() > 0.55 ? 0.55 : 0
    if ((style === 3 || style === 0) && h > 40) {
      const a = 0.42 + rnd() * 0.2, b = 0.24 + rnd() * 0.1
      add(x, 0, z, w, h * a, d, seed, style, color); add(x, h * a, z, w * 0.8, h * b, d * 0.82, seed, style, color); add(x, h * (a + b), z, w * 0.62, h * (1 - a - b), d * 0.64, seed, style, color, flood * 0.4)
      if (inner) { add(x, h, z, w * 0.42, 4.5, d * 0.44, seed, style, color, flood); add(x, h + 4.5, z, w * 0.22, 3, d * 0.24, seed, style, color, flood * 1.6) }
    } else {
      add(x, 0, z, w, h, d, seed, style, color)
      if (inner) { add(x + (rnd() - 0.5) * w * 0.3, h, z + (rnd() - 0.5) * d * 0.3, w * 0.36, 2.6 + rnd() * 2, d * 0.32, seed, 0, '#6a625c'); if (rnd() > 0.4) add(x + (rnd() - 0.5) * w * 0.6, h, z + (rnd() - 0.5) * d * 0.6, 2.4, 1.6, 3, seed, 0, '#8b8a8c') }
      if (style === 0 && inner) { add(x, h - 0.8, z, w + 0.8, 0.9, d + 0.8, seed, 0, color); if (rnd() > 0.45) tanks.push([x + (rnd() - 0.5) * w * 0.5, h, z + (rnd() - 0.5) * d * 0.5]) }
    }
  }
  const inClear = (x, z, w, d) => clear.some(([a, b, c, e]) => x + w / 2 > a && x - w / 2 < b && z + d / 2 > c && z - d / 2 < e)
  for (let k = 1; k >= -30; k--) for (const s of [-1, 1]) for (let x = 15.5; x < (low ? 190 : 330);) {
    const w = 15 + rnd() * 13
    for (const half of [0, 1]) {
      const d = 21.5, z = k * 60 - 52 + half * 22.5 + d / 2, xc = s * (x + w / 2), r = rnd()
      if (z > 76 || inClear(xc, z, w, d)) continue
      let h = 18 + r * r * 62 + (x > 30 ? 10 + rnd() ** 3 * 125 : 10)
      if (Math.hypot(xc - TOWER.x, z - TOWER.z) < 105) h = Math.min(h, 24 + rnd() * 12)
      if (xc < -88 && z > -1240 && z < -220) h = Math.min(h, 20 + rnd() * 24)
      if (z < PARK - 480) h = Math.min(h, 18 + rnd() * 26)
      if (z < PARK - 700) h = Math.min(h, 13 + rnd() * 15)
      if (z > -1500 && z < -700 && Math.abs(xc) > 120 && xc > 0 && rnd() > 0.86) h += 60 + rnd() * 50
      raise(xc, z, w - 0.5, d, h, true)
    }
    x += w
  }
  // The rest of the island, seen only from above or far away
  if (!low) for (let z = 40; z > -2300; z -= 34) for (let x = LAND.west + 14; x < LAND.east - 14;) {
    const w = 20 + rnd() * 16, xc = x + w / 2; x += w + (rnd() > 0.7 ? 9 : 1.5)
    if (Math.abs(xc) < 352 && z > -1930) continue
    raise(xc, z - (Math.floor(-z / 60) % 2) * 3, w, 27, 9 + rnd() * 20 + (x < 0 ? 0 : rnd() ** 6 * 90), false)
  }
  // Empire State Building: stone piers, stepped shoulders, floodlit top
  const S = '#c2b49f', T = TOWER
  for (const [w, y, h, f] of [[42, 0, 26, 0], [34, 26, 40, 0], [30, 66, 54, 0], [25, 120, 34, 0.5], [18, 154, 10, 1], [12, 164, 7, 1.5]]) add(T.x, y, T.z, w, h, w * 0.9, 0.37, 3, S, f)
  for (const [w, y, h, d] of [[24, 26, 52, 33], [19, 66, 62, 29], [14, 120, 38, 24.4]]) add(T.x, y, T.z, w, h, d, 0.37, 3, S, y > 100 ? 0.45 : 0)
  // Shafts for the other landmarks
  const stack = ([x, z], style, color, parts) => { const seed = rnd(); parts.forEach(([w, y, h, f = 0, d = w]) => add(x, y, z, w, h, d, seed, style, color, f)) }
  stack(WOOL, 3, '#cfc3ae', [[32, 0, 48], [20, 48, 44], [15, 92, 16, 0.6]])
  stack(CHRYSLER, 3, '#b9b4b0', [[33, 0, 34], [25, 34, 34], [17, 68, 82]])
  stack(LIFE, 3, '#c9bda6', [[31, 0, 40], [24, 40, 42], [17, 82, 22, 0.7]])
  stack(PARK432, 2, '#d8d5cf', [[17, 0, 226]])
  stack(GE, 3, '#bcae98', [[46, 0, 30, 0, 30], [38, 30, 52, 0, 22], [32, 82, 34, 0.2, 18], [26, 116, 16, 0.5, 15]])

  const geo = new BoxGeometry(1, 1, 1), mesh = new InstancedMesh(geo, buildingMaterial(low), list.length), kind = new Float32Array(list.length * 3), col = new Color()
  list.forEach(([x, y, z, w, h, d, seed, style, color, flood], i) => {
    o.position.set(x, y, z); o.scale.set(w, h, d); o.rotation.set(0, 0, 0); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); mesh.setColorAt(i, col.set(color)); kind.set([seed, style, flood], i * 3)
  })
  geo.setAttribute('kind', new InstancedBufferAttribute(kind, 3)); mesh.frustumCulled = false
  // Lay down depth first, so hidden walls cost nothing
  const depth = new InstancedMesh(geo, new MeshBasicMaterial({ colorWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }), list.length); depth.instanceMatrix = mesh.instanceMatrix; depth.frustumCulled = false; depth.renderOrder = -2

  const legs = [-1, 1].flatMap((a) => [-1, 1].map((b) => plain(box(0.18, 2.6, 0.18, a, 1.3, b))))
  const tank = mergeGeometries([...legs, plain(new CylinderGeometry(1.5, 1.55, 3, 16).translate(0, 4.1, 0)), plain(new ConeGeometry(1.7, 1.2, 16).translate(0, 6.2, 0))])
  const tankMesh = new InstancedMesh(tank, hazy(new MeshStandardMaterial({ color: '#4d372c', roughness: 0.95 })), tanks.length)
  o.scale.set(1, 1, 1); tanks.forEach((p, i) => { o.position.set(...p); o.updateMatrix(); tankMesh.setMatrixAt(i, o.matrix) }); tankMesh.frustumCulled = false
  const g = new Group(); g.add(depth, mesh, tankMesh, empireTop(), landmarks()); if (!low) g.add(horizon()); return g
}

const bright = (hex, k) => new MeshBasicMaterial({ color: new Color(hex).multiplyScalar(k) })
const beacon = (x, y, z) => new Mesh(new SphereGeometry(0.5, 8, 6).translate(x, y, z), bright('#ff4a38', 3))
function empireTop() {
  const g = new Group(); g.position.set(TOWER.x, 0, TOWER.z)
  const steel = hazy(new MeshStandardMaterial({ color: '#d9d4c8', roughness: 0.45, metalness: 0.2, emissive: '#fff0cf', emissiveIntensity: 0.34 })), glow = bright('#fff2d6', 1.5)
  const cyl = (a, b, h, y, n = 24) => g.add(new Mesh(new CylinderGeometry(a, b, h, n).translate(0, y, 0), steel))
  g.add(new Mesh(box(9, 3, 8.4, 0, 172.5, 0), steel)); cyl(3.3, 3.7, 15, 181.5); cyl(3.9, 3.9, 0.7, 189); cyl(2.6, 3.4, 2.4, 190.6); cyl(1.2, 2.5, 2.6, 193); cyl(0.55, 0.8, 9, 198.8, 10); cyl(0.32, 0.45, 12, 209, 8); cyl(0.1, 0.22, 13, 221.5, 6)
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.add(new Mesh(new BoxGeometry(0.42, 13, 0.42).translate(Math.cos(a) * 3.55, 181.6, Math.sin(a) * 3.55), glow)) }
  for (const [x, z] of [[4.1, 0], [-4.1, 0], [0, 4.1], [0, -4.1]]) g.add(new Mesh(box(x ? 1.8 : 1, 13, z ? 1.8 : 1, x, 180, z), steel))
  for (const y of [203, 207.5, 212, 216]) g.add(new Mesh(new CylinderGeometry(0.5, 0.5, 0.5, 8).translate(0, y, 0), glow))
  g.add(beacon(0, 228.4, 0)); return g
}
function landmarks() {
  const g = new Group(), glass = glassMaterial(), steel = hazy(new MeshStandardMaterial({ color: '#c9ccd6', roughness: 0.35, metalness: 0.5, emissive: '#fff3dc', emissiveIntensity: 0.2 }))
  const solid = (tris) => { const b = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(tris.flat(2), 3)); b.computeVertexNormals(); return b }
  const mast = (x, y, z, h, r = 0.9) => g.add(new Mesh(new CylinderGeometry(r * 0.15, r, h, 8).translate(x, y + h / 2, z), steel), beacon(x, y + h, z))
  { // One World Trade Center: a square that twists into a smaller square
    const [x, z] = WTC, a = 17, y0 = 14, y1 = 236, B = [[-a, -a], [a, -a], [a, a], [-a, a]].map(([p, q]) => [x + p, y0, z + q]), U = [[0, -a], [a, 0], [0, a], [-a, 0]].map(([p, q]) => [x + p, y1, z + q]), t = []
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; t.push([B[i], U[i], B[j]], [U[i], U[j], B[j]]) }
    g.add(new Mesh(solid(t), glass), new Mesh(box(34, 14, 34, x, 7, z), glass), new Mesh(new CylinderGeometry(9, 9, 2.5, 28).translate(x, 238, z), steel)); mast(x, 239, z, 54, 1.4)
  }
  { // Bank of America Tower: sliced glass and a tall spire
    const [x, z] = BOFA, r = 19, P = [[-r, -15], [r, -15], [r, 15], [-r, 15]], top = [196, 160, 172, 214], lo = P.map(([p, q]) => [x + p, 0, z + q]), hi = P.map(([p, q], i) => [x + p * 0.84, top[i], z + q * 0.84]), t = []
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; t.push([lo[i], hi[i], lo[j]], [hi[i], hi[j], lo[j]]) } t.push([hi[0], hi[3], hi[1]], [hi[3], hi[2], hi[1]])
    g.add(new Mesh(solid(t), glass)); mast(x - 6, 186, z + 5, 86, 1.1)
  }
  { // Chrysler Building: shrinking arches with lit triangles
    const [x, z] = CHRYSLER, lamp = bright('#fff3d2', 1.7)
    for (let i = 0; i < 6; i++) {
      const w = 15.6 * (1 - i * 0.145), y = 150 + i * 5, arch = new Shape().moveTo(-w / 2, 0).lineTo(w / 2, 0).lineTo(w / 2, 1).absellipse(0, 1, w / 2, w * 0.62, 0, Math.PI, false)
      for (const turn of [0, Math.PI / 2]) {
        const m = new Mesh(new ExtrudeGeometry(arch, { depth: w, bevelEnabled: false, curveSegments: 14 }).translate(0, 0, -w / 2), steel); m.position.set(x, y, z); m.rotation.y = turn; g.add(m)
        for (const f of [-1, 1]) for (let k = 1; k < 6; k++) { const a = (k / 6) * Math.PI, q = new Mesh(new ConeGeometry(0.62 * (1 - i * 0.1), 2.1 * (1 - i * 0.09), 3), lamp), px = Math.cos(a) * w * 0.4, py = y + 1 + Math.sin(a) * w * 0.5, off = f * (w / 2 + 0.05); q.position.set(turn ? x + off : x + px, py, turn ? z + px : z + off); q.scale[turn ? 'x' : 'z'] = 0.2; g.add(q) }
      }
    }
    mast(x, 178, z, 38, 1.5)
  }
  const roof = (r, h, x, y, z, m) => g.add(new Mesh(new ConeGeometry(r, h, 4).rotateY(Math.PI / 4).translate(x, y + h / 2, z), m))
  const gold = hazy(new MeshStandardMaterial({ color: '#e0a338', roughness: 0.45, metalness: 0.3, emissive: '#ffae35', emissiveIntensity: 0.75 })), copper = hazy(new MeshStandardMaterial({ color: '#5fa38c', roughness: 0.6, emissive: '#6fc7a8', emissiveIntensity: 0.22 }))
  roof(12, 21, LIFE[0], 104, LIFE[1], gold); g.add(new Mesh(box(1.8, 6, 1.8, LIFE[0], 127, LIFE[1]), bright('#ffe0a0', 1.6)))
  roof(10.4, 22, WOOL[0], 108, WOOL[1], copper); mast(WOOL[0], 129, WOOL[1], 9, 0.5)
  for (const [p, q] of [[-7, -7], [7, -7], [7, 7], [-7, 7]]) roof(1.7, 7, WOOL[0] + p, 108, WOOL[1] + q, copper)
  return g
}
// New Jersey, Brooklyn and Queens: dark land and thousands of small lights
function horizon() {
  const g = new Group(), rnd = random(77), pts = [], cols = [], col = new Color(), dark = hazy(new MeshStandardMaterial({ color: '#0b0c16', roughness: 1 }))
  for (const [x0, x1, z0, z1, n] of [[-3800, -1150, -3200, 1500, 3400], [1500, 3800, -3000, 700, 2600], [150, 3800, 760, 3600, 4200], [-900, -640, 1750, 1900, 90], [-3800, 150, 2700, 3700, 1500]]) {
    g.add(new Mesh(new PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, -15.4, (z0 + z1) / 2), dark))
    for (let i = 0; i < n; i++) { const e = rnd() ** 1.6; pts.push(x0 < 0 && x1 < 0 ? x1 - e * (x1 - x0) : x0 + e * (x1 - x0), -14 + rnd() ** 3 * 26, z0 + (z0 > 700 ? e : rnd()) * (z1 - z0)); col.set(rnd() > 0.25 ? '#ffb765' : rnd() > 0.4 ? '#dfe8ff' : '#ff6a4a').multiplyScalar(0.5 + rnd() * 1.3).toArray(cols, i * 0 + cols.length) }
  }
  g.add(new Points(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pts, 3)).setAttribute('color', new Float32BufferAttribute(cols, 3)), new PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false, fog: false })))
  return g
}

/* ---------- bridge ---------- */
// Granite blocks, drawn from world position
function stonework() {
  const m = hazy(new MeshStandardMaterial({ color: '#a8937c', roughness: 0.95 })), before = m.onBeforeCompile
  m.onBeforeCompile = (s) => { before(s); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    { float r = floor(hw.y / 1.1), a = (abs(hw.x) + hw.z) / 2.3 + mod(r, 2.) * .5; vec2 b = abs(vec2(fract(a), fract(hw.y / 1.1)) - .5), k = fract(sin(vec2(floor(a) * 12.9 + r * 78.2, r * 3.7 + floor(a) * 41.3)) * 43758.5); float near = 1. - smoothstep(40., 150., length(hw - cameraPosition));
      diffuseColor.rgb *= (.78 + .4 * k.x) * (1. - .5 * near * max(smoothstep(.47, .495, b.x), smoothstep(.44, .49, b.y))) * (.8 + .2 * smoothstep(-10., 30., hw.y)); }`) }
  return m
}

export function bridge(deckMaterial) {
  const g = new Group(), stone = stonework(), steel = hazy(new MeshStandardMaterial({ color: '#75675a', roughness: 0.7 }))
  const T = [310, 170], W = 13
  const s = new Shape().moveTo(-W, -18).lineTo(W, -18).lineTo(W, 50).lineTo(W + 0.9, 50).lineTo(W + 0.9, 54).lineTo(-W - 0.9, 54).lineTo(-W - 0.9, 50).lineTo(-W, 50).closePath()
  for (const c of [-1, 1]) s.holes.push(new Path().moveTo(c * 6.2 - 4.4, -1).lineTo(c * 6.2 + 4.4, -1).lineTo(c * 6.2 + 4.4, 26).quadraticCurveTo(c * 6.2 + 4, 34, c * 6.2, 39).quadraticCurveTo(c * 6.2 - 4, 34, c * 6.2 - 4.4, 26).closePath())
  const tower = new ExtrudeGeometry(s, { depth: 7, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 1 }).translate(0, 0, -3.5)
  for (const z of T) {
    const m = new Mesh(tower, stone); m.position.z = z; g.add(m)
    for (const x of [-12.2, 0, 12.2]) g.add(new Mesh(box(2.4, 68, 9.4, x, 15.5, z), stone))
    g.add(new Mesh(box(29, 1.4, 10.6, 0, 47.5, z), stone), new Mesh(box(34, 12, 16, 0, -14, z), stone))
  }
  const deck = new Mesh(new PlaneGeometry(26, 500).rotateX(-Math.PI / 2).translate(0, 0, 334), deckMaterial); g.add(deck)
  g.add(new Mesh(box(27, 1.6, 500, 0, -1, 334), steel))
  for (const x of [-13, 13]) g.add(new Mesh(box(0.3, 1.5, 500, x, 0.7, 334), steel))
  // Cables hang in curves between the towers, with a string of lights along the outer two
  const yAt = (z) => (z > T[0] ? 52 - Math.min(1, (z - T[0]) / 230) * 49 : z < T[1] ? 52 - Math.min(1, (T[1] - z) / 84) * 49 : 9 + 43 * ((z - 240) / 70) ** 2)
  const lines = [], bulbs = []
  for (const x of [-12.6, 0, 12.6]) {
    const pts = []; for (let z = 540; z >= 86; z -= 7) pts.push(new Vector3(x, yAt(z), z))
    g.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), 160, 0.32, 6), steel))
    for (let z = 536; z > 88; z -= 3.5) { lines.push(x, yAt(z), z, x, 0.5, z); if (x && z % 7 === 4) bulbs.push([x, yAt(z) + 0.6, z]) }
    for (const t of T) for (const dir of [-1, 1]) for (let i = 1; i < 15; i++) { const z = t + dir * i * 4.4; if (z > 88) lines.push(x, 50, t, x, 0.5, z) }
  }
  g.add(new LineSegments(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(lines, 3)), new LineBasicMaterial({ color: '#50436a', transparent: true, opacity: 0.62 })))
  const lamp = new InstancedMesh(new SphereGeometry(0.3, 8, 6), new MeshBasicMaterial({ color: new Color('#ffd9a0').multiplyScalar(2.6) }), bulbs.length)
  o.scale.set(1, 1, 1); bulbs.forEach((p, i) => { o.position.set(...p); o.updateMatrix(); lamp.setMatrixAt(i, o.matrix) }); lamp.frustumCulled = false; g.add(lamp)
  return g
}

/* ---------- cars ---------- */
function carGeometry(taxi) {
  const side = new Shape().moveTo(-2.35, 0.36).lineTo(2.3, 0.36).quadraticCurveTo(2.45, 0.6, 2.38, 0.82).lineTo(1.35, 0.98).lineTo(-1.75, 1.02).lineTo(-2.35, 0.95).closePath()
  const cab = new Shape().moveTo(-1.8, 0.96).lineTo(1.3, 0.96).lineTo(0.55, 1.5).quadraticCurveTo(0, 1.58, -0.9, 1.52).closePath()
  const roof = new Shape().moveTo(-1.12, 1.47).lineTo(0.55, 1.47).lineTo(0.42, 1.56).quadraticCurveTo(-0.2, 1.62, -0.95, 1.56).closePath()
  const ex = (s, w, b) => paint(plain(new ExtrudeGeometry(s, { depth: w - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 6 }).translate(0, 0, -w / 2 + b)), '#fff')
  const parts = [ex(side, 1.86, 0.08), paint(ex(cab, 1.6, 0.05), '#0c0c18'), ex(roof, 1.52, 0.04)]
  for (const x of [-1.5, 1.45]) for (const z of [-0.86, 0.86]) parts.push(paint(plain(new CylinderGeometry(0.36, 0.36, 0.24, 16).rotateX(Math.PI / 2).translate(x, 0.36, z)), '#07070c'), paint(plain(new CylinderGeometry(0.19, 0.19, 0.26, 10).rotateX(Math.PI / 2).translate(x, 0.36, z)), '#8b8a99'))
  if (taxi) for (const z of [-0.95, 0.95]) for (let i = 0; i < 9; i++) parts.push(paint(plain(box(0.2, 0.09, 0.03, -1.9 + i * 0.42, 0.8, z)), '#0c0c18'))
  return mergeGeometries(parts).rotateY(Math.PI / 2) // nose toward -z
}
export function taxi() {
  const g = new Group(), lamp = (hex, k) => new MeshBasicMaterial({ color: new Color(hex).multiplyScalar(k) }), brake = lamp('#ff2f22', 1)
  g.add(new Mesh(carGeometry(true), new MeshStandardMaterial({ color: new Color('#ffc21a').multiplyScalar(1.4), vertexColors: true, roughness: 0.34, metalness: 0 })))
  cabDetails(g)
  const top = text(256, 72, (x) => { x.fillStyle = '#fff3cf'; x.fillRect(0, 0, 256, 72); x.fillStyle = '#180f3d'; x.font = font(800, 58); x.textAlign = 'center'; x.fillText('TAXI', 128, 57) }); top.colorSpace = SRGBColorSpace
  g.add(new Mesh(box(1.02, 0.3, 0.3, 0, 1.76, 0.2), lamp('#ffe6a8', 0.9)))
  const face = new Mesh(new PlaneGeometry(0.98, 0.27), new MeshBasicMaterial({ map: top })); face.position.set(0, 1.76, 0.36); g.add(face)
  for (const x of [-0.72, 0.72]) g.add(new Mesh(box(0.4, 0.15, 0.06, x, 0.78, 2.42), brake), new Mesh(box(0.4, 0.15, 0.06, x, 0.72, -2.46), lamp('#fff1d6', 3)))
  g.add(beam()); g.userData.brakes = brake; return g
}
function cabDetails(g) {
  const dark = new MeshStandardMaterial({ color: '#0b0a14', roughness: 0.5 }), chrome = new MeshStandardMaterial({ color: '#b9b4cc', roughness: 0.3, metalness: 0.5 }), glass = new MeshStandardMaterial({ color: '#10142a', roughness: 0.12, metalness: 0.4 })
  g.add(new Mesh(box(1.9, 0.2, 0.16, 0, 0.46, 2.42), dark), new Mesh(box(1.9, 0.2, 0.16, 0, 0.46, -2.44), dark), new Mesh(box(1.5, 0.03, 0.05, 0, 0.93, 2.4), chrome), new Mesh(box(0.86, 0.2, 0.05, 0, 0.6, -2.46), dark))
  for (const x of [-1.03, 1.03]) g.add(new Mesh(box(0.2, 0.14, 0.1, x, 1.06, -0.75), dark), new Mesh(box(0.02, 0.03, 3, x * 0.92, 0.94, 0.1), chrome))
  const rear = new Mesh(new PlaneGeometry(1.34, 0.56), glass); rear.position.set(0, 1.24, 1.42); rear.rotation.x = -0.98; g.add(rear)
  const map = text(256, 128, (x) => { x.fillStyle = '#ffd866'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#180f3d'; x.textAlign = 'center'; x.font = font(700, 30); x.fillText('NEW YORK', 128, 36); x.font = font(800, 72); x.fillText('RRP 27', 128, 106) }); map.colorSpace = SRGBColorSpace
  const plateMesh = new Mesh(new PlaneGeometry(0.46, 0.23), new MeshBasicMaterial({ map, color: '#cfcfcf' })); plateMesh.position.set(0, 0.7, 2.47); g.add(plateMesh)
}
function beam() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128
  const x = c.getContext('2d'), gr = x.createRadialGradient(32, 122, 2, 32, 122, 118); gr.addColorStop(0, 'rgba(255,226,180,.55)'); gr.addColorStop(1, 'rgba(255,226,180,0)')
  x.fillStyle = gr; x.beginPath(); x.moveTo(22, 128); x.lineTo(0, 0); x.lineTo(64, 0); x.lineTo(42, 128); x.fill()
  const m = new Mesh(new PlaneGeometry(6, 13).rotateX(-Math.PI / 2).translate(0, 0.06, -8.7), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, blending: 2, depthWrite: false })); m.renderOrder = 2; return m
}
export function traffic(count) {
  const rnd = random(5), cars = [], g = new Group(), paints = ['#ffbf1f', '#ffbf1f', '#16151f', '#d8d5e2', '#5a5d78', '#7b2530', '#22304f', '#ffbf1f']
  const body = new InstancedMesh(carGeometry(false), new MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.15 }), count)
  const lampGeo = mergeGeometries([paint(plain(box(0.42, 0.16, 0.06, -0.72, 0.78, 2.42)), '#ff2a1e'), paint(plain(box(0.42, 0.16, 0.06, 0.72, 0.78, 2.42)), '#ff2a1e'), paint(plain(box(0.42, 0.16, 0.06, -0.72, 0.72, -2.46)), '#fff0d2'), paint(plain(box(0.42, 0.16, 0.06, 0.72, 0.72, -2.46)), '#fff0d2')])
  const lamps = new InstancedMesh(lampGeo, new MeshBasicMaterial({ vertexColors: true, color: new Color(2.6, 2.6, 2.6) }), count)
  for (let i = 0; i < count; i++) {
    const kind = i % 5
    if (kind < 2) cars.push({ x: -2.5, z: 400 - rnd() * 1770, v: 7 + rnd() * 3, r: Math.PI })
    else if (kind === 2) cars.push({ x: 5.75, z: 380 - rnd() * 1740, v: -9.5 - rnd() * 3, r: 0 })
    else if (kind === 3) cars.push({ x: (rnd() > 0.5 ? 1 : -1) * 8, z: 60 - Math.floor(rnd() * 23) * 60 - 14 - Math.floor(rnd() * 5) * 7, v: 0, r: 0 })
    else { const right = rnd() > 0.5; cars.push({ cross: true, x: -200 + rnd() * 400, z: -Math.floor(rnd() * 22) * 60 + (right ? 2.4 : -2.4), v: (right ? 1 : -1) * (6 + rnd() * 3), r: right ? -Math.PI / 2 : Math.PI / 2 }) }
    body.setColorAt(i, new Color(paints[(rnd() * paints.length) | 0]))
  }
  body.frustumCulled = lamps.frustumCulled = false; g.add(body, lamps)
  o.scale.set(1, 1, 1)
  const step = (dt, tz) => {
    cars.forEach((c, i) => {
      if (c.cross) { c.x += c.v * dt; if (Math.abs(c.x) > 210) c.x = -Math.sign(c.x) * 205 }
      else if (c.v) { c.z += c.v * dt; if (c.z > 410) c.z = -1372; if (c.z < -1375) c.z = 405 }
      o.position.set(c.cross ? c.x : c.x * (c.z > 60 ? 1 + Math.min(1, (c.z - 60) / 40) * (c.v < 0 ? 0.5 : 1.1) : 1), 0, c.z); o.rotation.set(0, c.r, 0)
      // Crossing cars skip the avenue while the camera is near, so none drive through the view
      const hide = (c.cross && Math.abs(c.x) < 14 && Math.abs(c.z - tz) < 70) || (!c.v && c.z > 60); o.scale.setScalar(hide ? 0.001 : 1); o.updateMatrix(); body.setMatrixAt(i, o.matrix); lamps.setMatrixAt(i, o.matrix)
    })
    body.instanceMatrix.needsUpdate = lamps.instanceMatrix.needsUpdate = true
  }
  return { group: g, step }
}

/* ---------- street furniture ---------- */
export function lamps() {
  const boards = [...BOARD_Z.map((z, i) => [z, boardSide(i)]), ...WORK_Z.map((z, i) => [z, boardSide(i)])]
  const spots = []; for (let z = 70; z > -1375; z -= 30) for (const s of [-1, 1]) if (!boards.some(([b, side]) => side === s && z + 5 - b > -9 && z + 5 - b < 19)) spots.push([s * 10.2, z + 5, s])
  const pole = mergeGeometries([plain(new CylinderGeometry(0.07, 0.13, 7.4, 8).translate(0, 3.7, 0)), plain(box(2.2, 0.09, 0.09, -1.05, 7.35, 0)), plain(box(0.8, 0.12, 0.3, -2.2, 7.3, 0))])
  const a = new InstancedMesh(pole, new MeshStandardMaterial({ color: '#2a2438', roughness: 0.6 }), spots.length), b = new InstancedMesh(box(0.7, 0.05, 0.24, -2.2, 7.22, 0), new MeshBasicMaterial({ color: new Color('#ffd0a0').multiplyScalar(3) }), spots.length)
  o.scale.set(1, 1, 1); spots.forEach(([x, z, s], i) => { o.position.set(x, 0, z); o.rotation.set(0, s > 0 ? 0 : Math.PI, 0); o.updateMatrix(); a.setMatrixAt(i, o.matrix); b.setMatrixAt(i, o.matrix) })
  o.rotation.set(0, 0, 0); a.frustumCulled = b.frustumCulled = false
  const g = new Group(); g.add(a, b); return g
}
export function steam() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), rnd = random(3); x.scale(2, 2)
  for (let i = 0; i < 40; i++) { const px = 40 + rnd() * 48, py = 40 + rnd() * 48, r = 12 + rnd() * 27, g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(226,222,232,.2)'); g.addColorStop(1, 'rgba(226,222,232,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128) }
  const map = new CanvasTexture(c), g = new Group(), puffs = []
  for (const [sx, sz] of [[-4.6, -24], [5.4, -112], [-4.8, -204], [4.8, -292], [-5, -388], [5, -562], [-4.7, -664], [4.8, -1046], [-5, -1136]]) for (let i = 0; i < 6; i++) { const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity: 0 })); puffs.push([m, sx, sz, i / 6]); g.add(m) }
  const step = (t, cam) => puffs.forEach(([m, x0, z0, ph]) => { const k = (t * 0.13 + ph) % 1; m.position.set(x0 + Math.sin(k * 3 + x0) * 0.7 + k * 1.2, 0.4 + k * 7.5, z0); m.scale.setScalar(1.6 + k * 5.5); m.material.opacity = Math.sin(k * Math.PI) * 0.2 * Math.min(1, Math.max(0, (m.position.distanceTo(cam.position) - 14) / 22)); m.quaternion.copy(cam.quaternion) })
  return { group: g, step }
}

/* ---------- washington square ---------- */
export function square() {
  const g = new Group(); g.position.z = PARK
  const marble = new MeshStandardMaterial({ color: '#efe4e2', roughness: 0.8, emissive: '#ffb98a', emissiveIntensity: 0.03 })
  const s = new Shape().moveTo(-10, 0).lineTo(10, 0).lineTo(10, 23).lineTo(-10, 23).closePath()
  s.holes.push(new Path().moveTo(-4.6, 0).lineTo(4.6, 0).lineTo(4.6, 10.5).absarc(0, 10.5, 4.6, 0, Math.PI, false).closePath())
  const arch = new Group(); arch.position.set(0, 0, -652)
  arch.add(new Mesh(new ExtrudeGeometry(s, { depth: 6, bevelEnabled: false, curveSegments: 24 }).translate(0, 0, -3), marble))
  for (const [w, h, d, y] of [[21.6, 0.8, 7.6, 17], [22.4, 0.5, 8.2, 17.7], [21, 0.5, 7, 22.8], [22, 0.7, 8, 23.4]]) arch.add(new Mesh(box(w, h, d, 0, y, 0), marble))
  for (const x of [-7.3, 7.3]) { arch.add(new Mesh(box(6, 1.2, 7.2, x, 0.6, 0), marble), new Mesh(box(5.9, 0.6, 6.9, x, 10.5, 0), marble)); for (const f of [-1, 1]) arch.add(new Mesh(box(3, 6.4, 0.3, x, 5.4, f * 3.1), marble), new Mesh(box(2.6, 3.4, 0.3, x, 14, f * 3.1), marble)) }
  arch.add(new Mesh(box(1.3, 2.2, 7.4, 0, 16, 0), marble)); g.add(arch)
  const rim = new MeshBasicMaterial({ color: new Color('#ffc58a').multiplyScalar(1.7) })
  for (const x of [-7.3, 7.3]) for (const f of [-1, 1]) g.add(new Mesh(box(4.6, 0.08, 0.16, x, 0.1, -652 + f * 4.4), rim))
  // Winter trees, wrapped in lights
  const rnd = random(21), trunks = [], pts = [], line = []
  for (let i = 0; i < 46; i++) {
    const sx = i % 2 ? 1 : -1, x = sx * (16 + rnd() * 52), z = -556 - rnd() * 226, h = 7 + rnd() * 5; trunks.push([x, z, h])
    for (let b = 0; b < 13; b++) {
      const a = rnd() * 6.28, y0 = h * (0.32 + rnd() * 0.3), len = 2 + rnd() * 3.4, x1 = x + Math.cos(a) * len, z1 = z + Math.sin(a) * len, y1 = y0 + 1.5 + rnd() * h * 0.5
      line.push(x, y0, z, x1, y1, z1)
      for (let q = 0; q < 9; q++) { const t = rnd(); pts.push(x + (x1 - x) * t + (rnd() - 0.5) * 0.5, y0 + (y1 - y0) * t + (rnd() - 0.5) * 0.5, z + (z1 - z) * t + (rnd() - 0.5) * 0.5) }
    }
  }
  const tm = new InstancedMesh(new CylinderGeometry(0.12, 0.3, 1, 7).translate(0, 0.5, 0), new MeshStandardMaterial({ color: '#33253a' }), trunks.length)
  trunks.forEach(([x, z, h], i) => { o.position.set(x, 0, z); o.scale.set(1, h * 0.75, 1); o.updateMatrix(); tm.setMatrixAt(i, o.matrix) }); o.scale.set(1, 1, 1); tm.frustumCulled = false
  g.add(tm, new LineSegments(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(line, 3)), new LineBasicMaterial({ color: '#3a2a44' })))
  const dot = document.createElement('canvas'); dot.width = dot.height = 32; const x = dot.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, '#fff'); gr.addColorStop(0.35, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32)
  g.add(new Points(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(pts, 3)), new PointsMaterial({ size: 0.52, map: new CanvasTexture(dot), color: new Color('#ffc887').multiplyScalar(1.5), transparent: true, depthWrite: false, blending: 2 })))
  return g
}

/* ---------- screens and signs ---------- */
const frameMat = new MeshStandardMaterial({ color: '#15101f', roughness: 0.5, metalness: 0.3 })
const loader = new TextureLoader()
let halo
function haloMap() {
  if (halo) return halo
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 8, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128)
  halo = new CanvasTexture(c); return halo
}
// A lit screen. Its picture loads only when the camera gets close.
// Pictures keep their fine detail: read a sharper mip level, then lift the edges a little
function crisp(m) {
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#ifdef USE_MAP
      vec2 px = max(fwidth(vMapUv) * .75, .6 / vec2(textureSize(map, 0))); vec4 c = texture2D(map, vMapUv, -.7);
      vec3 around = (texture2D(map, vMapUv + vec2(px.x, 0.), -.7).rgb + texture2D(map, vMapUv - vec2(px.x, 0.), -.7).rgb + texture2D(map, vMapUv + vec2(0., px.y), -.7).rgb + texture2D(map, vMapUv - vec2(0., px.y), -.7).rgb) * .25;
      diffuseColor *= vec4(clamp(c.rgb + (c.rgb - around) * .45, 0., 1.), 1.);
    #endif`)
  }
  return m
}
export function screen({ src, draw, w, h, at, turn = 0, tint = '#bda9ff', posts, thin, dim = 1, focus, data }) {
  const g = new Group(); g.position.set(...at); g.rotation.y = turn
  const face = crisp(new MeshBasicMaterial({ color: '#1b1440', fog: false })), pic = new Mesh(new PlaneGeometry(w, h), face), t = thin ? 0.14 : 0.5
  pic.position.z = t / 2 + 0.02; pic.userData = data ?? {}
  g.add(new Mesh(box(w + t, h + t, t), frameMat), pic)
  const glow = new Mesh(new PlaneGeometry(w * 1.9, h * 2.2), new MeshBasicMaterial({ map: haloMap(), color: tint, transparent: true, opacity: 0.38, depthWrite: false, blending: 2, side: DoubleSide })); glow.position.z = -t; g.add(glow)
  if (!thin) { const rim = new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(1.5) }); for (const s of [-1, 1]) g.add(new Mesh(box(w + t, 0.12, 0.12, 0, s * (h / 2 + t / 2), t / 2), rim)) }
  if (posts) for (const x of [-w * 0.34, w * 0.34]) g.add(new Mesh(box(thin ? 0.12 : 0.36, at[1], thin ? 0.12 : 0.36, x, -at[1] / 2, -0.1), frameMat))
  let asked = false
  const show = (map) => { map.colorSpace = SRGBColorSpace; map.anisotropy = 16; if (focus) { const [x, y, k] = focus; map.repeat.set(k, k); map.offset.set(x, 1 - y - k) } face.map = map; face.color.setScalar(dim); face.needsUpdate = true }
  const load = () => { if (asked) return; asked = true; if (draw) show(draw()); else loader.load(src, show) }
  return { group: g, pic, load, at }
}
export function text(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h); return new CanvasTexture(c)
}
export const font = (weight, px) => `${weight} ${px}px Schibsted, Arial, sans-serif`

// Vertical street signs, one for each tool
export function blades(names) {
  const g = new Group(), hues = ['#ffcb3d', '#ff8a6b', '#b9a4ff', '#5fe0c6', '#ffb27d']
  names.forEach((name, i) => {
    const s = i % 2 ? 1 : -1, row = Math.floor(i / 2), hue = hues[(i * 3 + row) % 5], W = 1024, H = 200
    const map = text(W, H, (x) => { x.fillStyle = '#140d33'; x.fillRect(0, 0, W, H); x.strokeStyle = hue; x.lineWidth = 9; x.strokeRect(14, 14, W - 28, H - 28); x.fillStyle = hue; x.textAlign = 'center'; x.textBaseline = 'middle'; let px = 118; do { x.font = font(750, px); px -= 4 } while (x.measureText(name).width > W - 120); x.fillText(name, W / 2, H / 2 + 6) })
    map.colorSpace = SRGBColorSpace; map.anisotropy = 8
    const len = 11.5, m = new Mesh(new PlaneGeometry(len, len * H / W), new MeshBasicMaterial({ map, color: new Color(1.25, 1.25, 1.25) })), b = new Group(), z = SIGNS_Z - (row % 5) * 9.5, y = 7.5 + ((row * 7.1 + (i % 2) * 3) % 27)
    b.add(m, new Mesh(box(len + 0.2, len * H / W + 0.2, 0.3, 0, 0, -0.18), frameMat)); b.position.set(s * 10.6, y, z); b.rotation.y = -s * 0.32; g.add(b)
  })
  return g
}

/* ---------- the county map, as a floor of light ---------- */
export async function counties() {
  const raw = await (await fetch('/data/counties.json')).json(), n = raw.length / 6, S = 7.6
  const lo = new Color('#4a37c9'), mid = new Color('#b7a2ff'), hi = new Color('#ffe2b0'), out = new Color('#ff5a40'), keep = new Color('#8f7bf5')
  const mesh = new InstancedMesh(new BoxGeometry(0.088 * S, 1, 0.088 * S).translate(0, 0.5, 0), new MeshBasicMaterial(), n), h = new Float32Array(n), target = new Float32Array(n), col = new Color(), want = Array.from({ length: n }, () => new Color()), now = Array.from({ length: n }, () => new Color('#1b1440'))
  mesh.frustumCulled = false
  const g = new Group(); g.position.set(-55, 0.5, PLAZA_Z)
  g.add(new Mesh(box(82, 1, 50, 0, -0.45, 0), new MeshStandardMaterial({ color: '#1a1240', roughness: 0.35 })), mesh)
  for (const s of [-1, 1]) g.add(new Mesh(box(82, 0.1, 0.15, 0, 0.08, s * 25), new MeshBasicMaterial({ color: new Color('#a78bff').multiplyScalar(1.8) })))
  // Sides are drawn darker than tops, so the columns read without a light
  mesh.material.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float sh;').replace('#include <begin_vertex>', '#include <begin_vertex>\nsh = normal.y > .5 ? 1.05 : abs(normal.x) > .5 ? .34 + position.y * .4 : .2 + position.y * .32;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float sh;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= sh;') }
  let moving = true
  const set = (mode) => {
    for (let i = 0; i < n; i++) {
      const at = i * 6, flags = raw[at + 5], k = { grid: 0, water: 1, storm: 2 }[mode]
      if (k === undefined) { target[i] = flags ? 0.03 : 0.3; want[i].copy(flags ? out : keep) } else {
        const v = raw[at + 2 + k] / 99; target[i] = 0.03 + v * (k ? 0.75 : 1.5)
        if (flags & (1 << k)) want[i].copy(out); else if (v < 0.5) want[i].copy(lo).lerp(mid, v * 2); else want[i].copy(mid).lerp(hi, v * 2 - 1)
      }
    }
    moving = true
  }
  const step = () => {
    if (!moving) return
    let far = 0
    for (let i = 0; i < n; i++) {
      h[i] += (target[i] - h[i]) * 0.07; far = Math.max(far, Math.abs(target[i] - h[i]))
      o.position.set((raw[i * 6] / 72 + 0.15) * S, 0.1, (-(raw[i * 6 + 1] / 72) + 0.1) * S); o.scale.set(1, Math.max(0.05, h[i] * S), 1); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix)
      mesh.setColorAt(i, col.copy(now[i].lerp(want[i], 0.07)))
    }
    o.scale.set(1, 1, 1); mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true; moving = far > 0.002
  }
  set('grid'); step()
  return { group: g, set, step }
}

/* ---------- the timeline over the road ---------- */
// An overhead sign before each win, with its date, and the year painted on the street
export function gantries(list) {
  const g = new Group()
  list.forEach(({ when, name }, i) => {
    const z = BOARD_Z[i] + GAP * 0.5 + (i % 2 ? 0 : 3), W = 1400, H = 300
    const map = text(W, H, (x) => {
      x.fillStyle = '#0c5a4a'; x.fillRect(0, 0, W, H); x.strokeStyle = '#eafff8'; x.lineWidth = 8; x.beginPath(); x.roundRect(14, 14, W - 28, H - 28, 26); x.stroke()
      x.fillStyle = '#ffd866'; x.font = font(700, 84); x.fillText(when, 64, 122); x.fillStyle = '#fff'; let px = 128; do { x.font = font(800, px); px -= 4 } while (x.measureText(name).width > W - 330); x.fillText(name, 62, 244)
      x.lineWidth = 20; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(W - 130, 236); x.lineTo(W - 130, 78); x.moveTo(W - 186, 132); x.lineTo(W - 130, 74); x.lineTo(W - 74, 132); x.stroke()
    })
    map.colorSpace = SRGBColorSpace; map.anisotropy = 8
    const face = new Mesh(new PlaneGeometry(11.6, 2.49), new MeshBasicMaterial({ map })); face.position.set(3.4, 8.3, z + 0.2)
    g.add(face, new Mesh(box(11.8, 2.7, 0.24, 3.4, 8.3, z), frameMat), new Mesh(box(20.4, 0.34, 0.34, 0, 9.4, z - 0.3), frameMat), new Mesh(box(20.4, 0.2, 0.2, 0, 7.5, z - 0.3), frameMat))
    for (const x of [-10.1, 10.1]) g.add(new Mesh(box(0.34, 9.7, 0.34, x, 4.85, z - 0.3), frameMat))
    const year = when.slice(-4)
    if (!i || year !== list[i - 1].when.slice(-4)) {
      const m = text(512, 1024, (x) => { x.translate(256, 512); x.scale(1, 3.4); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = 'rgba(240,235,255,.8)'; x.font = font(800, 200); x.fillText(year, 0, 0) })
      const paint_ = new Mesh(new PlaneGeometry(4.6, 11).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: m, transparent: true, depthWrite: false, opacity: 0.75 })); paint_.position.set(2.4, 0.03, z + 14); paint_.renderOrder = 1; g.add(paint_)
    }
  })
  return g
}

export function signals() {
  const at = []; for (let k = 0; k >= -22; k--) for (const s of [-1, 1]) at.push([s * 9.8, k * 60 - s * 6.8, s])
  const arm = mergeGeometries([plain(new CylinderGeometry(0.09, 0.14, 6.4, 8).translate(0, 3.2, 0)), plain(box(5.6, 0.12, 0.12, -2.8, 6.2, 0))]), head = mergeGeometries([plain(box(0.42, 1.2, 0.36, -5.4, 5.6, 0)), plain(box(0.42, 1.2, 0.36, -2.8, 5.6, 0))])
  const green = [-5.4, -2.8].map((x) => plain(new CylinderGeometry(0.14, 0.14, 0.05, 12).rotateX(Math.PI / 2).translate(x, 5.22, 0.2)))
  const g = new Group(); g.add(...[[arm, new MeshStandardMaterial({ color: '#24262a', roughness: 0.6 })], [head, new MeshStandardMaterial({ color: '#c99a1c', roughness: 0.6 })], [mergeGeometries(green), bright('#38ffb0', 2.4)]].map(([geo, mat]) => { const m = new InstancedMesh(geo, mat, at.length); at.forEach(([x, z, s], i) => { o.position.set(x, 0, z); o.scale.set(1, 1, 1); o.rotation.set(0, s > 0 ? 0 : Math.PI, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix) }); m.frustumCulled = false; return m }))
  o.rotation.set(0, 0, 0); return g
}
