// Every sound in the tour, made in the browser: no recordings to download or license.
// `ride(now)` is called each frame with what the cab and the camera are doing.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const GEARS = [0, 6, 13, 21, 40]

function noise(ctx, brown) {
  const n = ctx.sampleRate * 5, buf = ctx.createBuffer(2, n, ctx.sampleRate), fade = ctx.sampleRate * 0.5
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c), raw = new Float32Array(n + fade); let a = 0, b0 = 0, b1 = 0, b2 = 0
    for (let i = 0; i < raw.length; i++) {
      const w = Math.random() * 2 - 1
      if (brown) { a = (a + 0.02 * w) / 1.02; raw[i] = a * 3.5 } else { b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0527; raw[i] = (b0 + b1 + b2 + w * 0.1848) * 0.16 }
    }
    // Blend the end into the start so the loop has no click
    for (let i = 0; i < n; i++) { const k = i < fade ? i / fade : 1; d[i] = raw[i] * Math.sqrt(k) + (i < fade ? raw[n + i] * Math.sqrt(1 - k) : 0) }
  }
  return buf
}

export function createSound(ctx, out = ctx.destination) {
  const master = ctx.createGain(), limit = ctx.createDynamicsCompressor(); master.gain.value = 0; limit.threshold.value = -14; limit.ratio.value = 6
  master.connect(limit).connect(out)
  const brown = noise(ctx, true), pink = noise(ctx, false)
  const set = (param, v, t = 0.12) => param.setTargetAtTime(v, ctx.currentTime, t)
  const filter = (type, f, q = 0.7) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; return n }
  const bed = (buf, ...chain) => { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf; s.loop = true; g.gain.value = 0; let at = s; for (const n of chain) { at.connect(n); at = n } at.connect(g).connect(master); s.start(0, Math.random() * 4); return g }
  const hum = bed(brown, filter('highpass', 90), filter('lowpass', 260)), lap = bed(pink, filter('lowpass', 520), filter('highpass', 140)), wind = bed(brown, filter('bandpass', 300, 0.6)), road = bed(brown, filter('highpass', 70), filter('lowpass', 330))
  // A muffled four-cylinder car: many low harmonics, a narrow range of revs, and a little unevenness
  const engine = ctx.createGain(), tone = filter('lowpass', 210, 0.4), box = filter('peaking', 120, 0.9); box.gain.value = 5; engine.gain.value = 0; tone.connect(box).connect(engine).connect(master)
  const parts = [0, 0.12, 0.5, 0.1, 1, 0.09, 0.3, 0.07, 0.55, 0.05, 0.16, 0.04, 0.26, 0.02, 0.06, 0.02, 0.12], wave = ctx.createPeriodicWave(new Float32Array(parts.length), Float32Array.from(parts))
  const voices = [0.997, 1.004].map((ratio) => { const v = ctx.createOscillator(); v.setPeriodicWave(wave); v.frequency.value = 7 * ratio; v.connect(tone); v.start(); return [v, ratio] })
  // A short echo between the buildings, for horns and the bell
  const echo = ctx.createDelay(1), back = ctx.createGain(), dull = filter('lowpass', 1400); echo.delayTime.value = 0.21; back.gain.value = 0.34; echo.connect(dull).connect(back).connect(echo); dull.connect(master)
  const hit = (freq, level, length, type = 'sine', to = master, pan = 0, attack = 0.004) => {
    const t = ctx.currentTime, v = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner(); v.type = type; v.frequency.value = freq; p.pan.value = pan
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(level, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + length); v.connect(g).connect(p).connect(to); v.start(t); v.stop(t + length + 0.05); return v
  }
  const bell = () => { for (const [f, l, d] of [[1174.7, 0.05, 1.5], [2349.3, 0.018, 0.9], [3240, 0.007, 0.4]]) { hit(f, l, d); hit(f, l * 0.3, d, 'sine', echo) } }
  const muffle = filter('lowpass', 760); muffle.connect(master); muffle.connect(echo)
  const horn = () => { const base = [349, 392, 311][(Math.random() * 3) | 0], pan = Math.random() * 1.6 - 0.8, n = Math.random() > 0.6 ? 2 : 1; for (let i = 0; i < n; i++) setTimeout(() => { if (ctx.state === 'running') { hit(base, 0.022, 0.42, 'sawtooth', muffle, pan, 0.03); hit(base * 1.26, 0.018, 0.42, 'sawtooth', muffle, pan, 0.03) } }, i * 330) }
  let gear = 0, last = 0, wasAt = null, joint = 0, nextHorn = ctx.currentTime + 6

  return {
    on() { set(master.gain, 0.9, 0.35) },
    off() { set(master.gain, 0, 0.08) },
    ride({ speed, height, z, arrived, driving }) {
      const t = ctx.currentTime, v = Math.min(36, Math.abs(speed)), near = clamp(1 - (height - 9) / 36), high = clamp((height - 18) / 90)
      while (gear < GEARS.length - 2 && v > GEARS[gear + 1] + 0.6) gear++
      while (gear > 0 && v < GEARS[gear] - 1.2) gear--
      const revs = clamp((v - GEARS[gear]) / (GEARS[gear + 1] - GEARS[gear])), pull = clamp((v - last) * 14), base = (v < 0.3 ? 12 : 15 + revs * 7 + gear * 0.8) * (1 + Math.sin(t * 7.3) * 0.006 + Math.sin(t * 3.1) * 0.008); last = v
      for (const [osc, ratio] of voices) set(osc.frequency, base * ratio, 0.3)
      set(tone.frequency, (v < 0.3 ? 170 : 210) + revs * 90 + pull * 90, 0.25); set(engine.gain, near * (v < 0.3 ? 0.07 : 0.15 + revs * 0.04 + pull * 0.06), 0.25)
      set(road.gain, near * (v / 36) * 0.5, 0.3)
      set(hum.gain, 0.045 * (1 - high * 0.6), 0.5); set(wind.gain, high * (0.05 + Math.sin(t * 0.5) * 0.015), 0.6)
      // Water, only from the start to the end of the bridge
      set(lap.gain, clamp((z - 90) / 60) * (0.016 + Math.sin(t * 0.9) * 0.008), 0.6)
      // Steel joints in the bridge deck
      if (driving && z > 90 && v > 3) { const k = Math.floor(z / 11); if (k !== joint) { hit(62, 0.16, 0.13); hit(96, 0.06, 0.09, 'triangle') } joint = k }
      if (wasAt === null) wasAt = arrived
      if (arrived !== wasAt) { if (arrived >= 0) bell(); wasAt = arrived }
      if (t > nextHorn) { if (near > 0.2 && z < 60) horn(); nextHorn = t + 9 + Math.random() * 14 }
    },
  }
}
