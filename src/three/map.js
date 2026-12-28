import { BoxGeometry, Color, DirectionalLight, HemisphereLight, InstancedMesh, MeshStandardMaterial, Object3D, PerspectiveCamera, Scene, WebGLRenderer } from 'three'

const lo = new Color('#4a37c9'), mid = new Color('#b7a2ff'), hi = new Color('#ffe2b0'), out = new Color('#ff6b52'), keep = new Color('#8f7bf5')

export async function createMap(canvas, { buffer = false } = {}) {
  const raw = await (await fetch('/data/counties.json')).json()
  const n = raw.length / 6
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: buffer })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
  const scene = new Scene(), camera = new PerspectiveCamera(26, 2, 0.1, 100)
  const sun = new DirectionalLight('#fff0dc', 2.6); sun.position.set(-4, 7, 3)
  scene.add(sun, new HemisphereLight('#cfc4ff', '#2a1c86', 1.7))
  const mesh = new InstancedMesh(new BoxGeometry(0.088, 1, 0.088).translate(0, 0.5, 0), new MeshStandardMaterial({ roughness: 0.55 }), n)
  mesh.frustumCulled = false
  const root = new Object3D(); root.add(mesh); scene.add(root)
  const h = new Float32Array(n), target = new Float32Array(n), col = new Float32Array(n * 3), want = new Float32Array(n * 3)
  const o = new Object3D(), c = new Color()
  let moving = true, mode = 'grid'
  const aim = () => {
    for (let i = 0; i < n; i++) {
      const at = i * 6, flags = raw[at + 5], k = { grid: 0, water: 1, storm: 2 }[mode]
      if (k === undefined) { target[i] = flags ? 0.03 : 0.3; c.copy(flags ? out : keep) }
      else {
        const v = raw[at + 2 + k] / 99
        target[i] = 0.03 + v * (k ? 0.75 : 1.5)
        if (flags & (1 << k)) c.copy(out)
        else if (v < 0.5) c.copy(lo).lerp(mid, v * 2)
        else c.copy(mid).lerp(hi, v * 2 - 1)
      }
      c.toArray(want, i * 3)
    }
    moving = true
  }
  const step = (snap) => {
    if (!moving) return
    let far = 0
    const f = snap ? 1 : 0.1
    for (let i = 0; i < n; i++) {
      h[i] += (target[i] - h[i]) * f; far = Math.max(far, Math.abs(target[i] - h[i]))
      o.position.set(raw[i * 6] / 72 + 0.15, 0, -(raw[i * 6 + 1] / 72) + 0.1); o.scale.set(1, h[i], 1); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix)
      for (let j = i * 3; j < i * 3 + 3; j++) col[j] += (want[j] - col[j]) * f
      mesh.setColorAt(i, c.fromArray(col, i * 3))
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true
    moving = far > 0.002
  }
  aim()
  return {
    set(m) { mode = m; aim() },
    size(w, hh) {
      renderer.setSize(w, hh, false); camera.aspect = w / hh
      const d = Math.max(10.6, 20.5 / camera.aspect); camera.position.set(0, d * 0.72, d * 0.82); camera.lookAt(0, 0.1, 0.15); camera.updateProjectionMatrix()
    },
    render(x = 0, y = 0, snap = false) { step(snap); root.rotation.y = x * 0.22; root.rotation.x = y * 0.07; renderer.render(scene, camera) },
    get busy() { return moving },
    dispose() { mesh.geometry.dispose(); mesh.material.dispose(); mesh.dispose(); renderer.dispose() },
  }
}
