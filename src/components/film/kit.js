// Small building kit: shapes are collected by colour and merged, so a whole town draws in a few calls.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
export { THREE }
export const C = {
  ground: '#efd8bd',
  road: '#fcf1e2',
  yard: '#f4cfb8',
  mark: '#dfab93',
  cream: '#fff6ea',
  pink: '#eba997',
  rose: '#cf6b56',
  butter: '#f7cf82',
  peach: '#e79c75',
  mint: '#bcc79f',
  lilac: '#c98d80',
  plum: '#4a2520',
  mauve: '#94614f',
  pale: '#f3dfcb',
  paleRoof: '#e0ae97',
  leafA: '#bcc191',
  leafB: '#df8d72',
  leafC: '#eebd76',
  trunk: '#875846',
  belt: '#7a463b',
  white: '#ffffff',
  floor: '#d99c82',
}
const mats = {}
export const mat = (k) =>
  (mats[k] ??= new THREE.MeshStandardMaterial({
    color: C[k],
    roughness: 0.78,
    metalness: 0,
  }))
const cache = {}
const boxGeo = (w, h, d, r) => {
  const id = [w, h, d, r].join()
  return (cache[id] ??= r
    ? new RoundedBoxGeometry(w, h, d, 2, r)
    : new THREE.BoxGeometry(w, h, d))
}
export class Kit {
  constructor() {
    this.by = {}
    this.base = new THREE.Matrix4()
  }
  at(x, y, z, ry = 0) {
    this.base.makeRotationY(ry).setPosition(x, y, z)
    return this
  }
  add(g, k, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Matrix4()
        .makeRotationFromEuler(new THREE.Euler(rx, ry, rz))
        .setPosition(x, y, z)
        .premultiply(this.base),
      c = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(m)
    for (const a of Object.keys(c.attributes))
      if (!['position', 'normal', 'uv'].includes(a)) c.deleteAttribute(a)
    ;(this.by[k] ??= []).push(c)
    return this
  }
  // y is the bottom of the box.
  box(w, h, d, k, x, y, z, r = 0, ry = 0) {
    return this.add(boxGeo(w, h, d, r), k, x, y + h / 2, z, 0, ry)
  }
  cyl(r, h, k, x, y, z, n = 24, top = r) {
    return this.add(
      new THREE.CylinderGeometry(top, r, h, n),
      k,
      x,
      y + h / 2,
      z,
    )
  }
  wheel(r, w, x, y, z) {
    return this.add(
      new THREE.CylinderGeometry(r, r, w, 20),
      'plum',
      x,
      y,
      z,
      0,
      0,
      Math.PI / 2,
    )
  }
  // Gable roof, ridge along x.
  gable(w, h, d, k, x, y, z, ry = 0) {
    const s = new THREE.Shape()
    s.moveTo(-d / 2, 0)
    s.lineTo(d / 2, 0)
    s.lineTo(0, h)
    const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false })
    g.translate(0, 0, -w / 2)
    return this.add(g, k, x, y, z, 0, Math.PI / 2 + ry)
  }
  done(shadow = true) {
    const o = new THREE.Group()
    for (const [k, a] of Object.entries(this.by)) {
      const m = new THREE.Mesh(mergeGeometries(a), mat(k))
      m.castShadow = shadow && !['road', 'yard', 'mark', 'floor'].includes(k)
      m.receiveShadow = true
      o.add(m)
    }
    return o
  }
}
export function screen(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const x = c.getContext('2d'),
    t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  t.redraw = (...a) => {
    draw(x, ...a)
    t.needsUpdate = true
  }
  return t
}
// A drivable line with rounded corners. Points are [x, z, corner radius].
export class Track {
  constructor(pts, closed = false) {
    const V = pts.map((p) => new THREE.Vector2(p[0], p[1])),
      out = [],
      n = pts.length
    for (let i = 0; i < n; i++) {
      const p = V[i],
        a = V[(i - 1 + n) % n],
        b = V[(i + 1) % n],
        r = pts[i][2] ?? 0
      if ((!closed && (i === 0 || i === n - 1)) || !r) {
        out.push(p.clone())
        continue
      }
      const s = p.clone().add(
          a
            .clone()
            .sub(p)
            .setLength(Math.min(r, a.distanceTo(p) / 2)),
        ),
        e = p.clone().add(
          b
            .clone()
            .sub(p)
            .setLength(Math.min(r, b.distanceTo(p) / 2)),
        )
      for (let j = 0; j <= 14; j++) {
        const t = j / 14
        out.push(
          new THREE.Vector2(
            (1 - t) ** 2 * s.x + 2 * t * (1 - t) * p.x + t * t * e.x,
            (1 - t) ** 2 * s.y + 2 * t * (1 - t) * p.y + t * t * e.y,
          ),
        )
      }
    }
    if (closed) out.push(out[0].clone())
    this.p = out
    this.closed = closed
    this.l = [0]
    for (let i = 1; i < out.length; i++)
      this.l.push(this.l[i - 1] + out[i].distanceTo(out[i - 1]))
    this.len = this.l.at(-1)
  }
  point(s) {
    s = this.closed
      ? ((s % this.len) + this.len) % this.len
      : Math.min(this.len, Math.max(0, s))
    let a = 0,
      b = this.l.length - 1
    while (b - a > 1) {
      const m = (a + b) >> 1
      this.l[m] <= s ? (a = m) : (b = m)
    }
    const k = (s - this.l[a]) / (this.l[b] - this.l[a] || 1)
    return [
      this.p[a].x + (this.p[b].x - this.p[a].x) * k,
      this.p[a].y + (this.p[b].y - this.p[a].y) * k,
    ]
  }
  // Heading comes from two points an axle apart, so vehicles turn smoothly.
  pose(u, axle = 1.1) {
    const s = u * this.len,
      a = this.point(
        this.closed
          ? s - axle
          : Math.max(0, Math.min(this.len - axle * 2, s - axle)),
      ),
      b = this.point(
        this.closed
          ? s + axle
          : Math.min(this.len, Math.max(axle * 2, s + axle)),
      ),
      p = this.point(s)
    return { x: p[0], z: p[1], h: Math.atan2(b[0] - a[0], b[1] - a[1]) }
  }
}
