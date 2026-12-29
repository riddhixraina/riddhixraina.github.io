import { CanvasTexture, Color, MeshStandardMaterial, ShaderMaterial, UniformsUtils, Vector3 } from 'three'
import { PARK } from './shots'

// Colors shared by every shader. The sky blends between these four times of day.
// `low` is the horizon under the sun, `pink` the band above it, `cool` the horizon on the far side.
const c = (h) => new Color(h)
const times = [
  { top: c('#1c3f8f'), mid: c('#5d4a9c'), pink: c('#d9648c'), low: c('#ff9440'), cool: c('#5f649f'), glow: c('#ffb03a'), light: c('#ffd0b0'), amb: 0.5, sun: 0.85, lit: 0.2, stars: 0, dir: [0.72, 0.05, -0.7], haze: 0.00085 },
  { top: c('#10245c'), mid: c('#3a3472'), pink: c('#a04a72'), low: c('#f0763f'), cool: c('#333c70'), glow: c('#ff7a3a'), light: c('#d6c6d2'), amb: 0.5, sun: 0.75, lit: 0.27, stars: 0.12, dir: [0.42, 0.04, -0.9], haze: 0.00105 },
  { top: c('#040920'), mid: c('#0c1542'), pink: c('#1c2350'), low: c('#3a3350'), cool: c('#131b3c'), glow: c('#3b3a78'), light: c('#b4c0e2'), amb: 0.46, sun: 0.4, lit: 0.28, stars: 1, dir: [-0.3, 0.05, -0.9], haze: 0.0011 },
  { top: c('#173a92'), mid: c('#5a449f'), pink: c('#df5688'), low: c('#ff9930'), cool: c('#4c5a9f'), glow: c('#ffbf45'), light: c('#ffceb0'), amb: 0.48, sun: 0.85, lit: 0.19, stars: 0, dir: [-0.66, 0.045, 0.72], haze: 0.00042 },
]
const names = ['top', 'mid', 'pink', 'low', 'cool', 'glow', 'light']
export const shared = { time: { value: 0 }, lit: { value: 0.3 }, stars: { value: 0 }, sun: { value: new Vector3() }, density: { value: 0.001 } }
for (const k of names) shared[k] = { value: c('#000') }
const va = new Vector3(), vb = new Vector3()
export function setTime(t) {
  const i = Math.min(2, Math.floor(t)), f = t - i, a = times[i], b = times[i + 1], mix = (k) => a[k] + (b[k] - a[k]) * f
  for (const k of names) shared[k].value.copy(a[k]).lerp(b[k], f)
  shared.lit.value = mix('lit'); shared.stars.value = mix('stars'); shared.density.value = mix('haze')
  shared.sun.value.copy(va.fromArray(a.dir)).lerp(vb.fromArray(b.dir), f).normalize()
  return { amb: mix('amb'), sun: mix('sun') }
}

const noise = /* glsl */`
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
  float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 7.) * .28 + noise(p * 4.3 + 3.) * .17; }`
const skyColor = /* glsl */`
  uniform vec3 top, mid, pink, low, cool, glow, sun; uniform float stars, time;
  vec3 skyAt(vec3 d) {
    d = normalize(d); float h = max(d.y, 0.), a = dot(normalize(d.xz + .0001), normalize(sun.xz)) * .5 + .5, warm = smoothstep(.28, .98, a);
    vec3 base = mix(cool, mix(pink, low, smoothstep(.5, .92, a)), warm), band = mix(mid, pink, warm * .92);
    vec3 col = mix(base, band, smoothstep(.0, mix(.1, .19, warm), h)); col = mix(col, mix(top, mid, warm * .62), smoothstep(mix(.08, .16, warm), mix(.34, .52, warm), h)); col = mix(col, top, smoothstep(.16, .6, h));
    float s = max(dot(d, sun), 0.);
    return col + glow * (pow(s, 26.) * .2 + pow(s, 240.) * .35) * (1. - stars);
  }
  vec3 hazeAt(vec3 v) { return skyAt(vec3(v.x, .015, v.z)) * mix(.4, .8, stars); }`

export const skyMaterial = () => new ShaderMaterial({
  uniforms: shared, side: 1, depthWrite: false, fog: false,
  vertexShader: 'varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
  fragmentShader: /* glsl */`varying vec3 d; ${noise} ${skyColor}
    float deep(vec2 p) { return fbm(p) * .72 + fbm(p * 3.7 + 11.) * .28; }
    void main() {
      vec3 n = normalize(d), col = skyAt(n);
      float a = dot(normalize(n.xz + .0001), normalize(sun.xz)) * .5 + .5, h = max(n.y, 0.);
      // Long, flat evening clouds: dark on top, lit from below near the sun
      vec2 q = n.xz / (h + .1), w = vec2(fbm(q * .5 + 3.), fbm(q * .5 + 17.)) * .9;
      float c1 = smoothstep(.5, .74, deep(q * vec2(.42, 1.25) + w + time * .003)), c2 = smoothstep(.52, .8, deep(vec2(atan(n.x, n.z) * 2.6, n.y * 21.) + w * .5));
      float fade = smoothstep(.015, .07, h);
      vec3 dark = mix(top * .42, mid * .48, .5), litc = mix(pink * .85, low, smoothstep(.75, 1., a)) * 1.05;
      col = mix(col, mix(dark, col * .62, .35), c1 * fade * .74 * (1. - smoothstep(.55, .95, h)));
      col = mix(col, mix(dark * 1.2, litc, smoothstep(.55, .95, a) * smoothstep(.34, .06, h)), c2 * smoothstep(.02, .05, h) * (1. - smoothstep(.2, .38, h)) * .62);
      vec2 g = vec2(atan(n.x, n.z) * 90., n.y * 130.); float r = hash(floor(g));
      col += step(.988, r) * smoothstep(.3, 0., length(fract(g) - .5)) * stars * smoothstep(.12, .45, n.y) * (1. - c1) * (.6 + .4 * sin(time * 1.4 + r * 900.));
      gl_FragColor = vec4(col + (hash(gl_FragCoord.xy) - .5) * .006, 1.);
    }`,
})

export const waterMaterial = () => new ShaderMaterial({
  uniforms: shared,
  vertexShader: 'varying vec3 w; void main() { vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
  fragmentShader: /* glsl */`varying vec3 w; uniform float density; ${noise} ${skyColor}
    float swell(vec2 p) { float t = time * .5; return noise(p * vec2(.16, .34) + vec2(t, t * .3)) * .5 + noise(p * vec2(.42, .8) - vec2(t * .7, t)) * .3 + noise(p * vec2(1.1, 1.9) + t) * .2; }
    void main() {
      vec3 v = normalize(w - cameraPosition); float dist = length(w - cameraPosition), e = .35 + dist * .004, amp = 1. / (1. + dist * .012);
      float s0 = swell(w.xz); vec3 n = normalize(vec3((s0 - swell(w.xz + vec2(e, 0.))) / e * .55 * amp, 1., (s0 - swell(w.xz + vec2(0., e))) / e * .55 * amp));
      vec3 r = reflect(v, n); r.y = abs(r.y) + .015;
      float f = .04 + .96 * pow(1. - max(dot(-v, n), 0.), 5.);
      vec3 col = mix(top * .1 + mid * .06, skyAt(r) * .92, clamp(f * 1.15, 0., 1.));
      col += glow * pow(max(dot(r, sun), 0.), 180.) * 1.2 * (1. - stars);
      // City lights smeared along the shore
      float shore = smoothstep(260., 84., w.z) * step(84., w.z) * smoothstep(-560., -500., w.x), k = noise(vec2(w.x * .22, 3.)) * noise(vec2(w.x * .9, w.z * .06 + time * .5));
      col += vec3(1., .66, .34) * k * k * shore * 1.5;
      gl_FragColor = vec4(mix(col, hazeAt(v), 1. - exp(-pow(dist * density, 1.6))), 1.);
    }`,
})

// Wet street. With `mirror` it is a Reflector shader; without, it reflects a plain sky color.
export function groundShader(mirror) {
  return {
    name: 'Street', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
    vertexShader: 'uniform mat4 textureMatrix; varying vec4 m; varying vec3 w; void main() { m = textureMatrix * vec4(position, 1.); vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: /* glsl */`${mirror ? '#define MIRROR' : ''}
      varying vec4 m; varying vec3 w; uniform sampler2D tDiffuse; uniform vec3 light; uniform float density, lit; ${noise} ${skyColor}
      float band(float x, float c, float h) { float a = fwidth(x) * .75; return 1. - smoothstep(h - a, h + a, abs(x - c)); }
      void main() {
        vec3 v = normalize(w - cameraPosition); float dist = length(w - cameraPosition), near = smoothstep(90., 15., dist);
        float ax = abs(w.x), dz = abs(mod(w.z + 30., 60.) - 30.), park = step(w.z, ${(PARK - 546).toFixed(1)}) * step(ax, 76.) * step(${(PARK - 792).toFixed(1)}, w.z), deck = step(84., w.z);
        float ave = step(ax, 9.), cross_ = step(dz, 6.) * (1. - deck), road = max(ave, cross_) * (1. - park);
        float grain = noise(w.xz * 9.) * .5 + noise(w.xz * 31.) * .5, wet = smoothstep(.42, .7, fbm(w.xz * .11));
        vec3 base = mix(vec3(.15, .145, .155), vec3(.034, .034, .042), road);
        vec2 slab = abs(fract(w.xz / 1.6) - .5); base *= mix(1. - .4 * smoothstep(.48, .497, max(slab.x, slab.y)) * near, 1., road);
        base *= mix(1., .7 + .5 * noise(w.xz * .7), 1. - road);
        vec2 pave = abs(fract(w.xz / vec2(1.6, .8) + vec2(floor(w.z / .8) * .5, 0.)) - .5); base = mix(base, vec3(.13, .115, .12) * (1. - .45 * smoothstep(.46, .5, max(pave.x, pave.y)) * near), park);
        base *= .78 + grain * .44;
        // Patches, tar lines and tire tracks
        float tar = smoothstep(.02, .0, abs(noise(w.xz * vec2(.22, .09)) - .5)) * road; base *= 1. - tar * .45;
        base *= 1. - .28 * road * ave * (band(mod(ax, 4.55), 1.35, .28) + band(mod(ax, 4.55), 3.15, .28));
        float curb = band(ax, 9.15, .16) * (1. - cross_) * (1. - park) * (1. - deck); base = mix(base, vec3(.27, .26, .27), curb);
        vec2 mh = vec2(ax - 3.1, mod(w.z + 11., 37.) - 18.); float lid = length(mh); base = mix(base, vec3(.055) * (.6 + .6 * step(.5, fract(mh.x * 5.)) ), (1. - smoothstep(.42, .45, lid)) * road);
        float along = road * ave * (1. - cross_);
        float paint = (band(ax, 4.55, .07) * step(.55, fract(w.z / 6.))) * along, yellow = band(ax, .2, .06) * along;
        float walk = band(dz, 8., 1.3) * step(.5, fract(w.x / 1.3)) * ave * (1. - deck) * (1. - park), stopl = band(dz, 11., .22) * ave * (1. - deck) * (1. - park);
        float worn = smoothstep(.2, .55, noise(w.xz * 2.4) * .6 + grain * .5);
        base = mix(base, vec3(.5, .49, .47), max(max(paint, walk), stopl) * worn * .85); base = mix(base, vec3(.5, .31, .05), yellow * worn * .85);
        base *= .34 + light * .5;
        base += vec3(1., .78, .56) * .07 * lit * (.35 + exp(-pow(max(ax - 9., 0.) * .12, 2.))) * (1. - park);
        // From high up, streets read as thin lines of traffic light
        base += vec3(1., .55, .22) * road * smoothstep(120., 420., dist) * smoothstep(20., 90., cameraPosition.y) * (.12 + .5 * pow(noise(w.xz * vec2(.21, .21)), 3.)) * (1. - deck);
        float rough = mix(1., .16, wet), f = .05 + .95 * pow(1. - max(-v.y, 0.), 3.6);
        #ifdef MIRROR
          vec2 uv = m.xy / m.w, j = vec2(noise(w.xz * 3.1) - .5, noise(w.xz * 3.1 + 40.) - .5) * .014 * rough;
          vec3 r = vec3(0.); float tw = 0.;
          for (int i = 0; i < 9; i++) { float o = (float(i) - 4.) / 4., k = 1. - abs(o) * .75; r += min(texture2D(tDiffuse, uv + j + vec2(0., o * .05 * rough)).rgb, vec3(3.)) * k; tw += k; }
          r /= tw;
        #else
          vec3 r = skyAt(reflect(v, vec3(0., 1., 0.))) * .3 + vec3(1., .6, .3) * .12 * lit * (1. - deck);
        #endif
        vec3 col = base + r * f * mix(.26, .9, wet) * mix(.45, 1., road) * mix(1., .4, deck);
        gl_FragColor = vec4(mix(col, hazeAt(v), 1. - exp(-pow(dist * density, 1.6))), 1.);
      }`,
  }
}
export const groundUniforms = (material) => { Object.assign(material.uniforms, shared); return material }
export function plainGround() {
  const s = groundShader(false), material = new ShaderMaterial({ ...s, uniforms: UniformsUtils.clone(s.uniforms) })
  delete material.uniforms.color; delete material.uniforms.tDiffuse; delete material.uniforms.textureMatrix
  material.vertexShader = 'varying vec4 m; varying vec3 w; void main() { m = vec4(0.); vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }'
  return groundUniforms(material)
}

// Haze takes the color of the sky behind it, so distance looks like air rather than fog.
export function hazy(mat) {
  mat.onBeforeCompile = (s) => {
    for (const k of [...names.slice(0, 6), 'sun', 'stars', 'time', 'density']) s.uniforms[k] = shared[k]
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 hw;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 hp = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nhp = instanceMatrix * hp;\n#endif\nhw = (modelMatrix * hp).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 hw; uniform float density; ${skyColor}`).replace('#include <opaque_fragment>', '#include <opaque_fragment>\nvec3 hv = hw - cameraPosition; gl_FragColor.rgb = mix(gl_FragColor.rgb, hazeAt(normalize(hv)), 1. - exp(-pow(length(hv) * density, 1.6)));')
  }
  return mat
}

// Shop names for the street floor, sixteen to a sheet
function shopNames() {
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 512; c.height = 1024
  x.fillStyle = '#000'; x.fillRect(0, 0, 512, 1024); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 46px Schibsted, sans-serif'
  ;['DELI & GROCERY', 'PIZZA', 'COFFEE', 'BOOKS', 'LAUNDROMAT', 'FLOWERS', 'HARDWARE', 'PHARMACY', 'BAGELS', 'SHOE REPAIR', 'DINER', 'BAKERY', 'RECORDS', 'BARBER SHOP', 'NOODLES', 'WINE & SPIRITS'].forEach((t, i) => x.fillText(t, 256, i * 64 + 34, 490))
  const t = new CanvasTexture(c); t.anisotropy = 8; return t
}

// One material draws every building. Windows come from the size of each box, so nothing is textured.
// kind: seed, style (0 brick, 1 glass, 2 ribbon windows, 3 stone piers), floodlight strength
export function buildingMaterial(low) {
  const mat = new MeshStandardMaterial({ roughness: 0.86, metalness: 0 })
  hazy(mat); const haze = mat.onBeforeCompile, names_ = shopNames(); mat.addEventListener('dispose', () => names_.dispose())
  mat.onBeforeCompile = (s) => {
    haze(s); s.uniforms.lit = shared.lit; s.uniforms.names = { value: names_ }
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 kind; varying vec3 bp, bn, bw, bk, bs;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        bs = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); bp = position * bs; bn = normal; bk = kind; bw = (instanceMatrix * vec4(position, 1.)).xyz;`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${low ? '' : '#define ROOMS'}\nuniform float lit; uniform sampler2D names; varying vec3 bp, bn, bw, bk, bs; vec3 bLight; ${noise}
        // A box-shaped room behind each window: where does the view ray land?
        vec3 room(vec2 f, vec3 rd, float deep_, vec2 id, vec3 tone) {
          vec3 p = vec3(f, 0.), inv = 1. / (rd + vec3(1e-4)), t3 = (step(vec3(0.), rd) * vec3(1., 1., deep_) - p) * inv; float t = min(min(t3.x, t3.y), t3.z); vec3 q = p + rd * t;
          float ceil_ = step(t3.y, min(t3.x, t3.z)) * step(0., rd.y), back = step(t3.z, min(t3.x, t3.y)), floor_ = step(t3.y, min(t3.x, t3.z)) * step(rd.y, 0.);
          vec3 wall = tone * mix(.5, .8, back) * (1. - .45 * q.z / deep_);
          wall = mix(wall, tone * (.5 + 2.4 * step(abs(q.x - .5), .2) * step(.25, fract(q.z * 1.4))), ceil_); wall *= 1. - .6 * floor_;
          float desk = step(q.y, .3 + .22 * hash(id + floor(q.x * 4.))) * back; return wall * (1. - .7 * desk);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        bLight = vec3(0.); vec3 view = normalize(bw - cameraPosition), stone = diffuseColor.rgb; float bd = length(bw - cameraPosition);
        if (abs(bn.y) < .5) {
          bool sx = abs(bn.x) > .5; float seed = bk.x, style = bk.y, u = sx ? bp.z + bs.z * .5 : bp.x + bs.x * .5, wide = sx ? bs.z : bs.x, y = bw.y, yl = bp.y + bs.y * .5;
          vec2 cell = style < .5 ? vec2(1.75, 2.9) : style < 1.5 ? vec2(1.35, 2.75) : style < 2.5 ? vec2(2.6, 2.9) : vec2(1.5, 2.7);
          float cols = max(2., floor(wide / cell.x)); vec2 g = vec2(u / wide * cols, y / cell.y), id = floor(g), f = fract(g), fw = max(fwidth(g), vec2(.0001));
          vec2 lo = style < .5 ? vec2(.24, .2) : style < 1.5 ? vec2(.04, .06) : style < 2.5 ? vec2(.0, .34) : vec2(.24, .16), hi = style < .5 ? vec2(.76, .8) : style < 1.5 ? vec2(.96, .96) : style < 2.5 ? vec2(1., .86) : vec2(.76, .78);
          vec2 e = smoothstep(lo - fw * .7, lo + fw * .7, f) * (1. - smoothstep(hi - fw * .7, hi + fw * .7, f)); if (style > 1.5 && style < 2.5) e.x = 1. - .8 * (1. - smoothstep(.02, .05 + fw.x, abs(fract(f.x * 2.) - .5)));
          float far = smoothstep(.4, 1.2, max(fw.x, fw.y)), win = mix(e.x * e.y, (hi.x - lo.x) * (hi.y - lo.y), far);
          // Lights cluster: whole floors in offices, scattered rooms in apartments
          float r = hash(id + seed * 91.7), fl = hash(vec2(id.y, seed * 13.)), pack = style < .5 || style > 2.5 ? .55 + .9 * noise(id * vec2(.25, .4) + seed * 40.) : step(.62, fl) * 2.3 + .18;
          float chance = clamp(lit * pack * (.6 + .8 * hash(vec2(seed * 7., 2.))), 0., .9), on = step(1. - chance, r); on = mix(on, chance, far);
          float pick = hash(id * 1.7 + seed); vec3 warm = mix(vec3(1., .6, .24), vec3(1., .83, .56), pick); if (style > .5 && style < 2.5) warm = mix(vec3(1., .86, .58), vec3(.84, .93, 1.), step(.72, hash(vec2(seed, id.y))) * .8);
          float power = mix(.14 + 1.05 * pow(hash(id + 5.3), 2.4), .5, far);
          vec3 inside = warm * power;
          #ifdef ROOMS
          if (bd < 95. && far < .9) {
            vec3 rd = sx ? vec3(view.z, view.y, abs(view.x)) : vec3(view.x, view.y, abs(view.z)); rd /= vec3(cell, 3.2);
            vec3 rm = room(f, rd, 1.25, id, warm * (.25 + power) * 1.5); float blind = step(1. - .75 * pow(hash(id + 8.1), 2.2), 1. - f.y + .18) ;
            rm = mix(rm, warm * power * .55 * (.85 + .15 * sin(f.y * 90.)), blind * step(style, .6)); inside = mix(rm, inside, smoothstep(55., 95., bd));
          }
          #endif
          bLight = inside * win * on;
          // Dark glass mirrors the sky; more so at a grazing angle
          vec3 rf = reflect(view, bn + vec3(hash(id + seed) - .5, (hash(id + 2.) - .5) * .6, hash(id + 4.) - .5) * .035 * step(.5, style)); float fr = .07 + .93 * pow(1. - abs(dot(view, bn)), 4.);
          vec3 mirror = skyAt(vec3(rf.x, abs(rf.y) + .02, rf.z)) * mix(smoothstep(4., 70., y), 1., .12) * (style > .5 && style < 1.5 ? .52 : .34);
          bLight += mirror * fr * win * mix(1., .4, on);
          // Masonry: courses, piers, stained tops, shadow under each lintel
          float close_ = smoothstep(70., 14., bd), course = smoothstep(.06, .0, abs(fract(y * 3.1) - .5) - .44) , stain = .72 + .4 * fbm(vec2(u * .35, y * .06 + seed * 30.));
          stone *= stain * (.9 + .2 * noise(vec2(u, y) * 7.) * close_); if (style < .5) stone *= 1. - .16 * course * close_;
          if (style > 2.5) { float pier = smoothstep(.3, .36, abs(f.x - .5)); stone *= mix(1., mix(.42, 1.12, pier), 1. - far * .7); if (mod(id.x, 4.) < .5) stone *= 1.08; }
          if (style < .5) { stone *= 1. - .35 * (1. - smoothstep(.0, .12, f.y - hi.y)) * step(hi.y, f.y) * (1. - far); stone *= 1. + .5 * smoothstep(.05, .0, abs(f.y - lo.y + .03)) * step(lo.x - .04, f.x) * step(f.x, hi.x + .04) * (1. - far); }
          if (style > 1.5 && style < 2.5) stone *= 1.15;
          vec2 inner = min(f - lo, hi - f) * cell; float reveal = smoothstep(.0, .16, min(inner.x, hi.y - f.y > 0. ? (hi.y - f.y) * cell.y * .7 : 0.)); bLight *= mix(mix(.35, 1., reveal), 1., far);
          float sash = style < .5 || style > 2.5 ? smoothstep(.012 + fw.y, .0, abs(f.y - .5) - .012) * (1. - far) : 0.; bLight *= 1. - .8 * sash;
          diffuseColor.rgb = mix(stone, vec3(.012, .016, .028), win);
          diffuseColor.rgb *= mix(.4, .72, smoothstep(0., 62., y)); float cap = smoothstep(1.3, .9, bs.y - yl); diffuseColor.rgb = mix(diffuseColor.rgb, stone * 1.2, cap * step(6., bs.y)); bLight *= 1. - cap * step(6., bs.y);
          // Street floor: shop windows with frames, signs and awnings
          if (y < 5.2 && bs.y > 8.) {
            float shops = max(1., floor(wide / 6.5)), si = floor(u / wide * shops), sh = hash(vec2(si, seed + 4.)); vec2 s = vec2(fract(u / wide * shops), y / 5.2), sf = fwidth(s) + .0001;
            float glass = smoothstep(.05, .05 + sf.x, s.x) * smoothstep(.95, .95 - sf.x, s.x) * smoothstep(.1, .1 + sf.y, s.y) * smoothstep(.68, .68 - sf.y, s.y), mull = smoothstep(.03, .0, abs(fract(s.x * 4.) - .5) - .48) + smoothstep(.012, .0, abs(s.y - .56) - .006), open_ = step(.28, sh);
            vec3 tone = mix(vec3(1., .64, .32), vec3(.8, .9, 1.), step(.74, sh)), goods = vec3(.25 + .9 * pow(noise(vec2(u * 2.4, y * 2.2) + seed * 40.), 1.4)); float shelf = .55 + .45 * step(.2, fract(y * 1.25));
            #ifdef ROOMS
              vec3 rd2 = sx ? vec3(view.z, view.y, abs(view.x)) : vec3(view.x, view.y, abs(view.z)); goods = room(vec2(s.x, clamp(s.y / .68, 0., 1.)), rd2 / vec3(6.5, 3.5, 5.), 1., vec2(si, seed), vec3(1.)) * .7 + goods * .32;
            #endif
            float board = smoothstep(.7, .71, s.y) * smoothstep(.88, .87, s.y) * smoothstep(.03, .04, s.x) * smoothstep(.97, .96, s.x); vec3 hue = .5 + .5 * cos(6.283 * (sh * 3. + vec3(0., .33, .6)));
            diffuseColor.rgb = mix(stone * .45, hue * .16, board); bLight = tone * goods * shelf * glass * (1. - clamp(mull, 0., 1.) * .85) * mix(.05, 1.9, open_); bLight = min(bLight, vec3(.95));
            float sx_ = (sx ? bn.x > 0. : bn.z < 0.) ? 1. - s.x : s.x; vec2 nt = vec2((sx_ - .14) / .72, (s.y - .715) / .15);
            float words = texture2D(names, vec2(nt.x, (floor(hash(vec2(si, seed + 9.)) * 16.) + clamp(nt.y, .02, .98)) / 16.)).r * step(0., nt.x) * step(nt.x, 1.) * step(0., nt.y) * step(nt.y, 1.); bLight += mix(hue, vec3(1., .9, .75), .6) * words * board * .75 * open_;
          }
          float street = exp(-y / 7.) * lit * 2.; bLight += diffuseColor.rgb * vec3(1., .78, .58) * street;
          // Floodlights at the foot of the upper tiers
          bLight += stone * vec3(1., .88, .62) * bk.z * (exp(-yl / 9.) * 2.6 + .35) * (1. - win * .75);
        } else { float n = noise(bw.xz * .9), v = step(.8, noise(bw.xz * .45 + 20.)); diffuseColor.rgb = mix(vec3(.05, .05, .06), vec3(.11, .1, .1), n * .7 + v * .3); }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += min(bLight, vec3(1.6));')
  }
  return mat
}

// Mirrored glass for the landmark towers that aren't plain boxes
export const glassMaterial = () => new ShaderMaterial({
  uniforms: shared, side: 2,
  vertexShader: 'varying vec3 w, n; void main() { vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }',
  fragmentShader: /* glsl */`varying vec3 w, n; uniform float density, lit; ${noise} ${skyColor}
    void main() {
      vec3 v = normalize(w - cameraPosition), t = normalize(cross(n, vec3(0., 1., 0.))); float dist = length(w - cameraPosition);
      vec2 g = vec2(dot(w, t) / 1.4, w.y / 2.7), id = floor(g), f = fract(g), fw = fwidth(g); float far = smoothstep(.4, 1.2, max(fw.x, fw.y));
      vec3 r = reflect(v, normalize(n)); float fr = .16 + .84 * pow(1. - abs(dot(v, n)), 3.);
      vec3 col = vec3(.012, .018, .034) + skyAt(vec3(r.x, abs(r.y) + .02, r.z)) * fr * .75;
      float floorOn = step(.7, hash(vec2(id.y, 3.))), on = mix(step(1. - lit * (.3 + 1.7 * floorOn), hash(id)), lit * .7, far);
      col += mix(vec3(1., .8, .5), vec3(.85, .93, 1.), step(.7, hash(vec2(id.y, 9.)))) * on * .34 * mix(.35, 1.3, hash(id + 3.)) * smoothstep(.04, .1, f.x) * smoothstep(.12, .2, f.y);
      col *= 1. - .35 * (1. - smoothstep(.0, .08 + fw.y, f.y)) * (1. - far);
      gl_FragColor = vec4(mix(col, hazeAt(v), 1. - exp(-pow(dist * density, 1.6))), 1.);
    }`,
})
