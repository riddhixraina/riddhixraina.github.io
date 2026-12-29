import {
  CatmullRomCurve3, Color, DirectionalLight, FogExp2, Group, HalfFloatType, HemisphereLight, Mesh, NeutralToneMapping, PerspectiveCamera, PlaneGeometry, PointLight, Raycaster, Scene, SphereGeometry, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { awards, expertise, moreWork, wins, writing } from '../../data/site'
import { blades, bridge, buildings, counties, font, gantries, lamps, screen, signals, square, steam, taxi, text, traffic } from './build'
import { groundShader, groundUniforms, plainGround, setTime, shared, skyMaterial, waterMaterial } from './materials'
import { BOARD_Z, boardSide, PARK, stops, TOWER, WIN_ORDER, WORK_Z } from './shots'

const ease = (x) => x * x * x * (x * (x * 6 - 15) + 10)
const soft = (a, b, x) => ease(Math.min(1, Math.max(0, (x - a) / (b - a))))
const ride = WIN_ORDER.map((k) => wins.find((w) => w.key === k))

// Signs drawn on a canvas, for work that has no screenshot
const sign = (top, title, line, hue) => () => text(1400, 875, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#1d1457'); g.addColorStop(1, '#3a259e'); x.fillStyle = g; x.fillRect(0, 0, w, h)
  x.fillStyle = hue; x.font = font(650, 54); x.fillText(top, 90, 170); x.fillStyle = '#fff'; x.font = font(800, 150); title.forEach((t, i) => x.fillText(t, 84, 370 + i * 160))
  x.fillStyle = '#d8cfff'; x.font = font(500, 54); x.fillText(line, 90, h - 90)
})
const departures = () => text(1400, 875, (x, w, h) => {
  x.fillStyle = '#0d0a1c'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffcb3d'; x.font = font(750, 58); x.fillText('More work', 60, 92)
  moreWork.filter((m) => !['DocuFlow', 'SpecterRossAI', 'Astro-RAG'].includes(m.name)).forEach((m, i) => {
    const step = Math.min(76, (h - 146) / (moreWork.length - 3)), y = 124 + step * (i + 0.7); x.fillStyle = i % 2 ? '#141029' : '#1a1535'; x.fillRect(40, y - step * 0.66, w - 80, step * 0.9)
    x.fillStyle = '#fff'; x.font = font(650, 42); x.fillText(m.name, 64, y); x.fillStyle = '#ffcb3d'; x.font = font(500, 34); x.textAlign = 'right'; x.fillText(m.kind, w - 64, y - 2); x.textAlign = 'left'
  })
})
const plate = (big, small) => () => text(1024, 512, (x, w, h) => {
  x.fillStyle = '#160e3c'; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.fillStyle = '#fff'; const rows = [big].flat(); let px = rows.length > 1 ? 118 : 170; do { x.font = font(800, px); px -= 6 } while (rows.some((r) => x.measureText(r).width > w - 100)); rows.forEach((r, i) => x.fillText(r, w / 2, rows.length > 1 ? 165 + i * 122 : 270)); x.fillStyle = '#ffcb3d'; x.font = font(600, 62); x.fillText(small, w / 2, 390)
})
const podShot = (redraw) => () => text(1400, 875, (x, w, h) => {
  x.fillStyle = '#ffcb3d'; x.fillRect(0, 0, w, h)
  ;['shop', 'match', 'done'].forEach((f, i) => { const im = new Image(); im.onload = () => { const iw = 362, ih = iw * 963 / 480, px = 110 + i * 410, py = i === 1 ? 50 : 84; x.fillStyle = '#180f3d'; x.beginPath(); x.roundRect(px - 9, py - 9, iw + 18, ih + 18, 30); x.fill(); x.save(); x.beginPath(); x.roundRect(px, py, iw, ih, 22); x.clip(); x.drawImage(im, px, py, iw, ih); x.restore(); redraw() }; im.src = `/img/pod-${f}.webp` })
})

// The part of each screenshot worth reading from the street: left, top and width, as fractions
const FOCUS = { astro: [0.12, 0.12, 0.76], docuflow: [0, 0, 0.72], specter: [0.015, 0, 0.67], transit: [0.066, 0.2, 0.55], wound: [0, 0, 0.7], dolmen: [0.185, 0.09, 0.815] }

function allScreens() {
  const list = []
  const put = (o) => { const s = screen(o); list.push(s); return s }
  const avenue = (z, s, o) => put({ w: 15, h: 9.4, at: [11.5 * s, 8.8, z], turn: -s * 1, posts: true, ...o })
  ride.forEach((w, i) => {
    const o = { tint: w.tint, data: { href: w.links[0][1] } }, size = w.key === 'ally' ? 1100 : 1400
    if (w.key === 'pod') { const s = avenue(BOARD_Z[i], boardSide(i), { ...o, draw: podShot(() => { if (s.pic.material.map) s.pic.material.map.needsUpdate = true }) }) } else avenue(BOARD_Z[i], boardSide(i), { ...o, focus: FOCUS[w.key], src: `/img/screen-${w.key}-${size}.webp` })
  })
  avenue(WORK_Z[0], 1, { src: '/img/screen-preppilot-1010.webp', h: 8.2, tint: '#8b78f5', data: { href: '/work/preppilot/' } })
  avenue(WORK_Z[1], -1, { draw: sign('Successful attacks: 12.2% down to 5.3%', ['CartBlanche'], 'A shopping agent built to resist fake reviews', '#ffcb3d'), tint: '#ff9f68', data: { href: '/work/cartblanche/' } })
  avenue(WORK_Z[2], 1, { draw: sign('Up to 10 times faster than eager PyTorch', ['GPU', 'kernels'], 'Llama and Qwen operations, rewritten in Triton', '#5fe0c6'), tint: '#5fe0c6', data: { href: '/work/triton-kernels/' } })
  avenue(WORK_Z[3], -1, { draw: departures, tint: '#ffcb3d' })
  const face = Math.PI / 2
  put({ draw: plate('Optum', '2022 to 2025'), w: 20, h: 10, at: [TOWER.x + 17.4, 50, TOWER.z], turn: face, tint: '#ffcb3d' })
  put({ draw: plate(['Sustainable Energy', 'Transitions Group'], 'NYU, 2026'), w: 18, h: 9, at: [TOWER.x + 15.4, 99, TOWER.z], turn: face, tint: '#bda9ff' })
  put({ draw: plate('Dolmen, Ally', 'Co-founder and CTO'), w: 17, h: 8.5, at: [TOWER.x + 12.9, 139, TOWER.z], turn: face, tint: '#ff8a6b' })
  awards.forEach(([key], i) => { const s = i % 2 ? 1 : -1, row = Math.floor(i / 2); put({ src: `/img/award-${key}-1400.webp`, w: 6.3, h: 4.5, at: [s * 6.6, 4.4, PARK - 584 - row * 8], turn: -s * 0.42, thin: true, posts: true, tint: '#ffc58a', data: { award: i } }) })
  ;[['/img/we26-booth-1200.webp', 8, 6, -8.6, 0.24], ['/img/we26-gear-1600.webp', 7.6, 6.84, 0, 0], ['/img/we26-group-1600.webp', 8, 6, 8.6, -0.24]].forEach(([src, w, h, x, turn]) => put({ src, w, h, at: [x, 6.6, PARK - 692 + Math.abs(x) * 0.2], turn, thin: true, posts: true, tint: '#bda9ff' }))
  writing.forEach((w, i) => put({ src: `/img/screen-${w.key}-1400.webp`, focus: FOCUS[w.key], w: 8.4, h: 5.25, at: [(i - 1) * 9.2, 5.8, PARK - 742 + Math.abs(i - 1) * 2.4], turn: (1 - i) * 0.34, thin: true, posts: true, tint: '#ffcb3d', data: { href: w.href } }))
  return list
}

export async function createCity(canvas, { low = false, calm = false, buffer = false } = {}) {
  await Promise.all([600, 800].map((w) => document.fonts.load(`${w} 40px Schibsted`)))
  const renderer = new WebGLRenderer({ canvas, antialias: low, powerPreference: 'high-performance', preserveDrawingBuffer: buffer })
  renderer.toneMapping = NeutralToneMapping
  const scene = new Scene(), camera = new PerspectiveCamera(46, 1, 0.3, 5200)
  scene.fog = new FogExp2('#000', shared.density.value)
  const hemi = new HemisphereLight('#fff', '#2a1c55', 1), sun = new DirectionalLight('#fff', 1)
  scene.add(hemi, sun, sun.target)
  const sky = new Mesh(new SphereGeometry(1500, 32, 24), skyMaterial()); sky.frustumCulled = false; sky.renderOrder = 2; scene.add(sky)

  const plain = plainGround()
  scene.add(buildings(low), bridge(plain), lamps(), signals(), square())
  const water = new Mesh(new PlaneGeometry(8000, 8000).rotateX(-Math.PI / 2).translate(0, -16, 0), waterMaterial()); water.renderOrder = 1; scene.add(water)
  const wall = new Mesh(new PlaneGeometry(1620, 17).translate(290, -8.5, 84), new plain.constructor({ vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'void main() { gl_FragColor = vec4(.035, .028, .07, 1.); }' })); scene.add(wall)
  const flat = new PlaneGeometry(1620, 2400).translate(290, 0, 0); let mirror = null
  const ground = new Mesh(flat, plain); ground.rotation.x = -Math.PI / 2; ground.position.z = -1116; scene.add(ground)
  if (!low) {
    mirror = new Reflector(flat, { textureWidth: 1280, textureHeight: 760, multisample: 0, clipBias: 0.002, shader: groundShader(true) })
    groundUniforms(mirror.material); mirror.rotation.x = -Math.PI / 2; mirror.position.z = -1116; scene.add(mirror); ground.visible = false
  }
  for (const [x, y, z, hex, power, far] of [[-9, 1.5, PARK - 640, '#ffb27d', 260, 40], [9, 1.5, PARK - 640, '#ffb27d', 260, 40], [0, 6, PARK - 652, '#ffcf9a', 120, 24], [0, 8, PARK - 668, '#ffb27d', 300, 50], [TOWER.x + 30, 60, TOWER.z + 30, '#b9a4ff', 1500, 120], [0, 30, 196, '#ffb98a', 900, 70]]) { const l = new PointLight(hex, power, far, 1.9); l.position.set(x, y, z); scene.add(l) }

  const signs = blades(expertise.flatMap((e) => e.tools.split(', ')).slice(0, 30)); scene.add(signs)
  const boards = allScreens(), boardGroup = new Group(); boards.forEach((b) => boardGroup.add(b.group)); scene.add(boardGroup)
  const cab = taxi(); scene.add(cab, gantries(ride.map((w) => ({ when: w.date, name: w.name }))))
  const cars = traffic(low ? 70 : 150), smoke = steam(); scene.add(cars.group, smoke.group)
  const map = await counties(); scene.add(map.group)

  // Every leg between two stops, measured in meters, laid end to end on one odometer
  const V = (a) => new Vector3(...a), n = stops.length
  const legs = stops.slice(0, -1).map((a, i) => {
    const b = stops[i + 1]
    if (a.drive) return { a, b, drive: true, len: a.cab - b.cab }
    const pts = [[a.p, a.l], ...(a.via ?? []), [b.p, b.l]], path = new CatmullRomCurve3(pts.map((x) => V(x[0])), false, 'centripetal'), look = new CatmullRomCurve3(pts.map((x) => V(x[1])), false, 'centripetal')
    return { a, b, path, look, len: path.getLength() * 0.8 }
  })
  const start = [0]; legs.forEach((g, i) => start.push(start[i] + g.len))
  const eye = new Vector3(), at = new Vector3(), pa = new Vector3(), la = new Vector3(), white = new Color('#fff')
  let goal = 0, cruise = 27, pos = 0, speed = 0, force = 0, arrived = 0, w = 1, h = 1, ratio = 1, full = 1, parked = false, px = 0, py = 0, sx = 0, sy = 0, slow = 0, frames = 0, bloom = null, composer = null
  // The bridge has a pier in the middle, so the cab keeps further right until it reaches the city
  const lane = (z) => 2.5 + soft(66, 100, z) * 3.2

  // The cab speeds up, cruises and brakes like a car, however quickly the page is scrolled
  function travel(dt) {
    const d = start[goal] - pos, left = Math.abs(d), dir = Math.sign(d)
    if (left < 0.05) { pos = start[goal]; speed = 0; force = 0; arrived = goal; return }
    const brake = 10 * Math.max(1, cruise / 30), before = speed
    const top = Math.min(cruise, Math.sqrt(2 * brake * left), 1.2 + left * 1.7 * Math.max(1, cruise / 60))
    if (dir * speed < 0) speed += dir * brake * 2 * dt
    else speed = dir * Math.min(top, Math.abs(speed) + 9.5 * Math.max(1, cruise / 30) * dt)
    pos += Math.sign(speed) * Math.min(Math.abs(speed) * dt, dir * speed > 0 ? left : Infinity)
    force += ((speed - before) / Math.max(dt, 0.001) - force) * Math.min(1, dt * 7)
    arrived = left < 3 ? goal : -1
  }
  if (!low) {
    composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }))
    bloom = new UnrealBloomPass(new Vector2(1, 1), 0.3, 0.5, 1)
    composer.addPass(new RenderPass(scene, camera)); composer.addPass(bloom); composer.addPass(new OutputPass())
  }
  const resize = () => { const r = parked ? full : ratio; renderer.setPixelRatio(r); renderer.setSize(w, h, false); composer?.setPixelRatio(r); composer?.setSize(w, h) }

  function place(dt) {
    let i = 0; while (i < legs.length - 1 && pos >= start[i + 1]) i++
    const { a, b, len, drive, path, look } = legs[i], done = pos - start[i], f = Math.min(1, done / len), tall = h > w
    const t = setTime(Math.min(2.999, a.sky + (b.sky - a.sky) * f)), sideOf = (s) => (s.side === 'left' ? -1 : 1)
    const from = drive ? 1 - soft(0, a.out ?? 30, done) : 1 - soft(0, 0.4, f), to = drive ? soft(len - (b.near ?? 36), len, done) : soft(0.6, 1, f)
    // Cab
    const moved = drive ? f : soft(0.45, 1, f), z = a.cab + (b.cab - a.cab) * moved, pull = drive ? (from * (a.id.startsWith('win') ? 1 : 0) + to) * 0.7 : 0
    const x0 = lane(z) + pull, yaw = (lane(z - 1.5) - lane(z + 1.5)) / 3
    cab.position.set(x0, 0, z); cab.rotation.set(Math.max(-0.05, Math.min(0.05, force * 0.0028)), -yaw, 0)
    cab.userData.brakes.color.set('#ff140a').multiplyScalar(force * Math.sign(speed || 1) < -1.5 || !speed ? 2.1 : 0.85)
    let rush = 0
    if (drive) {
      rush = Math.min(1, Math.abs(speed) / 34) * (1 - Math.max(from, to))
      const back = 10.4 + Math.min(2.4, Math.abs(speed) * 0.05), t0 = shared.time.value
      eye.set(x0 - 0.5, 3.5 + (calm ? 0 : Math.sin(t0 * 9) * 0.012 * rush), z + back); at.set(x0 * 0.55, 3, z - 20)
      eye.lerp(pa.fromArray(a.p), from).lerp(pa.fromArray(b.p), to); at.lerp(la.fromArray(a.l), from).lerp(la.fromArray(b.l), to)
    } else { path.getPointAt(f, eye); look.getPoint(path.getUtoTmapping(f), at) }
    camera.position.copy(eye); camera.up.set(0, 1, 0); camera.lookAt(at)
    if (tall) camera.position.addScaledVector(pa.copy(at).sub(eye).setY(0).normalize(), -(Math.min(5, eye.y * 0.5) * Math.max(from, to) + (a.back ?? 0) * from + (b.back ?? 0) * to))
    if (!calm) { sx += (px - sx) * Math.min(1, dt * 2.5); sy += (py - sy) * Math.min(1, dt * 2.5); camera.rotateY(-sx * 0.05); camera.rotateX(-sy * 0.03) }
    camera.fov = (tall ? 66 : 46) + rush * 13; camera.aspect = w / h
    const shift = sideOf(a) * from + sideOf(b) * to
    camera.setViewOffset(w, h, tall ? 0 : shift * w * 0.17, h * (tall ? 0.06 + 0.19 * Math.max(from, to) : 0.05), w, h)
    hemi.intensity = t.amb * 1.5; hemi.color.copy(shared.light.value).lerp(white, 0.6); hemi.groundColor.copy(shared.cool.value).lerp(white, 0.12).multiplyScalar(0.6)
    sun.intensity = t.sun * 1.7; sun.color.copy(shared.light.value); sun.target.position.copy(eye); sun.position.copy(eye).addScaledVector(shared.sun.value, 100); sun.position.y += 16
    scene.fog.color.copy(shared.cool.value).lerp(shared.pink.value, 0.3).multiplyScalar(0.6); scene.fog.density = shared.density.value; sky.position.copy(camera.position)
    for (const b_ of boards) if (Math.hypot(b_.at[1] - eye.y, b_.at[2] - eye.z) < 170) b_.load()
    return { arrived, from: i, to: Math.min(n - 1, i + 1), f, left: Math.abs(start[goal] - pos), goal, speed, height: eye.y, z: cab.position.z, driving: Boolean(drive) }
  }
  const draw = () => (composer ? composer.render() : renderer.render(scene, camera))

  const ray = new Raycaster(), ndc = new Vector2()
  const api = {
    go(i, snap) { if (i !== goal) cruise = Math.max(27, Math.abs(start[i] - pos) / 4.5); goal = i; if (snap || calm) { pos = start[i]; speed = 0 } },
    pointer(x, y) { px = x; py = y },
    mode: map.set,
    size(a, b) { w = a; h = b; ratio = Math.min(devicePixelRatio, low ? 1.5 : 2); full = low ? Math.min(devicePixelRatio, 2) : Math.min(2, Math.max(1.5, devicePixelRatio)); resize() },
    pick(x, y) { ndc.set((x / w) * 2 - 1, -(y / h) * 2 + 1); ray.setFromCamera(ndc, camera); const hit = ray.intersectObjects(boards.map((b) => b.pic), false)[0]; return hit && hit.distance < 90 && Object.keys(hit.object.userData).length ? hit.object.userData : null },
    frame(dt, watch) {
      if (!calm) shared.time.value += dt
      travel(dt); const now = place(dt); map.step(); cars.step(calm ? 0 : dt, eye.z); smoke.step(shared.time.value, camera)
      // Full sharpness whenever the cab is parked, so the billboards can be read
      if (parked !== (speed === 0 && arrived >= 0)) { parked = !parked; if (full !== ratio) resize() }
      draw()
      // Drop quality on slow machines: first sharpness, then the street's mirror
      if (watch && !parked && ++frames > 40) { slow = slow * 0.96 + dt * 0.04; if (slow > 0.026 && frames > 110) { frames = 0; slow = 0.016; if (ratio > 1) { ratio = Math.max(1, ratio - 0.3); resize() } else if (mirror?.visible) { mirror.visible = false; ground.visible = true } else if (bloom?.enabled) bloom.enabled = false; else if (ratio > 0.7) { ratio = 0.7; resize() } } }
      return now
    },
    info: () => ({ ...renderer.info.render, ratio: parked ? full : ratio, moving: ratio, mirror: mirror?.visible, slow }),
    dispose() { scene.traverse((m) => { m.geometry?.dispose(); [m.material].flat().forEach((x) => { x?.map?.dispose(); x?.dispose() }) }); mirror?.dispose(); composer?.dispose(); renderer.dispose() },
  }
  return api
}
