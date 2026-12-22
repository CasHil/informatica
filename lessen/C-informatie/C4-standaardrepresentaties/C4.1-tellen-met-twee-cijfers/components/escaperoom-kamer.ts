/**
 * Het computerlokaal waarin je opgesloten zit, gebouwd uit losse blokken (meters; de achtermuur
 * is z = -3). Geeft terug wat tijdens het spel beweegt of verandert.
 */
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { KLEUR, briefje, cijfer, lokaalbord, prent, scherm, schoolbord, uitzicht, vloer, woord } from './escaperoom-texturen'

type Drie = [number, number, number]
const B = 3.6 // half the width of the room
const D = 3 // half the depth
const H = 3.1

const verf = (kleur: THREE.ColorRepresentation, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color: kleur, roughness: 0.75, ...extra })
const STOF = {
  muur: verf('#6f6ca8', { roughness: 0.95 }),
  lambri: verf('#3b3972', { roughness: 0.8 }),
  lijst: verf(KLEUR.cream),
  hout: verf('#b98556', { roughness: 0.6 }),
  donker: verf('#2a2860', { roughness: 0.5 }),
  beige: verf('#e2d9c3', { roughness: 0.65 }),
  metaal: verf('#c9c6dd', { roughness: 0.3, metalness: 0.85 }),
  zon: verf(KLEUR.zon, { roughness: 0.45 }),
  blad: verf('#5e5aa6', { roughness: 0.7, side: THREE.DoubleSide }),
}

function zet(groep: THREE.Object3D, vorm: THREE.BufferGeometry, stof: THREE.Material, plek: Drie) {
  const m = new THREE.Mesh(vorm, stof)
  m.position.set(...plek)
  m.castShadow = true
  m.receiveShadow = true
  groep.add(m)
  return m
}
function blok(groep: THREE.Object3D, stof: THREE.Material, maat: Drie, plek: Drie) {
  return zet(groep, new RoundedBoxGeometry(...maat, 3, Math.min(0.03, Math.min(...maat) * 0.3)), stof, plek)
}
const buis = (groep: THREE.Object3D, stof: THREE.Material, [boven, onder, hoog]: Drie, plek: Drie) => zet(groep, new THREE.CylinderGeometry(boven, onder, hoog, 32), stof, plek)
/** Een plat plaatje met een tekening, dat zelf een beetje licht geeft zodat je het kunt lezen. */
function plaat(groep: THREE.Object3D, map: THREE.Texture, [b, h, gloed]: Drie, plek: Drie) {
  const stof = verf('#ffffff', { map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: gloed, roughness: 0.9 })
  const m = zet(groep, new THREE.PlaneGeometry(b, h), stof, plek)
  m.castShadow = false
  return m
}

function muren(kamer: THREE.Group) {
  const vorm = new THREE.Shape([[-B, 0], [B, 0], [B, H], [-B, H]].map(([x, y]) => new THREE.Vector2(x, y)))
  const gat = (x: number, y: number, [b, h]: [number, number]) => vorm.holes.push(new THREE.Path([[x - b / 2, y], [x + b / 2, y], [x + b / 2, y + h], [x - b / 2, y + h]].map(([p, q]) => new THREE.Vector2(p, q))))
  gat(0, 0.001, [1.1, 2.2])
  gat(-2.2, 1.45, [1.7, 1.15])
  zet(kamer, new THREE.ExtrudeGeometry(vorm, { depth: 0.2, bevelEnabled: false }), STOF.muur, [0, 0, -D - 0.2])
  const grond = zet(kamer, new THREE.PlaneGeometry(B * 2, D * 2), verf('#ffffff', { map: vloer(), roughness: 0.55 }), [0, 0, 0])
  grond.rotation.x = -Math.PI / 2
  zet(kamer, new THREE.BoxGeometry(B * 2, 0.1, D * 2), verf('#9a97cf', { roughness: 1 }), [0, H + 0.05, 0])
  for (const kant of [-1, 1]) {
    zet(kamer, new THREE.BoxGeometry(0.2, H, D * 2 + 0.4), STOF.muur, [kant * (B + 0.1), H / 2, 0])
    zet(kamer, new THREE.BoxGeometry(0.04, 0.95, D * 2), STOF.lambri, [kant * (B - 0.02), 0.475, 0])
    zet(kamer, new THREE.BoxGeometry(0.07, 0.06, D * 2), STOF.lijst, [kant * (B - 0.03), 0.98, 0])
    // The panelling of the back wall, left and right of the door.
    zet(kamer, new THREE.BoxGeometry(2.95, 0.95, 0.04), STOF.lambri, [kant * 2.12, 0.475, -D + 0.02])
    zet(kamer, new THREE.BoxGeometry(2.95, 0.06, 0.07), STOF.lijst, [kant * 2.12, 0.98, -D + 0.03])
  }
}

function raam(kamer: THREE.Group) {
  plaat(kamer, uitzicht().map, [2.1, 1.5, 0.9], [-2.2, 2.05, -D - 0.45])
  for (const y of [1.45, 2.6]) blok(kamer, STOF.lijst, [1.86, 0.08, 0.16], [-2.2, y, -D + 0.02])
  for (const x of [-3.05, -2.2, -1.35]) blok(kamer, STOF.lijst, [0.07, 1.2, 0.1], [x, 2.02, -D + 0.01])
}

function deur(kamer: THREE.Group) {
  for (const x of [-0.61, 0.61]) blok(kamer, STOF.lijst, [0.13, 2.32, 0.28], [x, 1.16, -D - 0.06])
  blok(kamer, STOF.lijst, [1.35, 0.13, 0.28], [0, 2.26, -D - 0.06])
  // The hinge is on the left, so the group turns around the edge of the door.
  const scharnier = new THREE.Group()
  scharnier.position.set(-0.54, 0, -D - 0.08)
  kamer.add(scharnier)
  blok(scharnier, STOF.zon, [1.07, 2.17, 0.07], [0.54, 1.1, 0])
  const paneel = verf('#d79f00', { roughness: 0.5 })
  for (const [y, h] of [[0.5, 0.62], [1.5, 0.98]]) blok(scharnier, paneel, [0.76, h, 0.03], [0.54, y, 0.035])
  const knop = zet(scharnier, new THREE.SphereGeometry(0.05, 24, 16), STOF.metaal, [0.96, 1.02, 0.1])
  knop.scale.z = 0.8
  buis(scharnier, STOF.metaal, [0.02, 0.02, 0.08], [0.96, 1.02, 0.06]).rotation.x = Math.PI / 2

  blok(kamer, STOF.donker, [0.78, 0.25, 0.1], [0, 2.6, -D + 0.05])
  const uitgang = plaat(kamer, woord('Uitgang', KLEUR.cream, KLEUR.indigo).map, [0.7, 0.175, 0.15], [0, 2.6, -D + 0.105])

  // The corridor behind the door: only light and a floor, seen once the door is open.
  const gang = new THREE.MeshBasicMaterial({ color: '#ffe9a8', toneMapped: false })
  const licht = zet(kamer, new THREE.PlaneGeometry(6, 4), gang, [0, 1.6, -D - 3.2])
  licht.castShadow = false
  const loper = zet(kamer, new THREE.PlaneGeometry(6, 3), verf('#e9c25a'), [0, 0, -D - 1.7])
  loper.rotation.x = -Math.PI / 2
  return { scharnier, uitgang: uitgang.material }
}

function bureau(kamer: THREE.Group) {
  const g = new THREE.Group()
  g.position.set(-2.2, 0, -2.5)
  kamer.add(g)
  blok(g, STOF.hout, [2, 0.06, 0.85], [0, 0.76, 0])
  for (const x of [-0.92, 0.92]) blok(g, STOF.donker, [0.06, 0.74, 0.75], [x, 0.37, 0])
  blok(g, STOF.donker, [0.5, 0.5, 0.7], [0.62, 0.48, 0])
  for (const y of [0.35, 0.59]) { blok(g, STOF.lambri, [0.44, 0.21, 0.02], [0.62, y, 0.355]); blok(g, STOF.metaal, [0.14, 0.02, 0.03], [0.62, y, 0.375]) }
  // An old monitor with the note on its screen.
  blok(g, STOF.beige, [0.42, 0.05, 0.36], [-0.12, 0.815, -0.08])
  blok(g, STOF.beige, [0.68, 0.56, 0.46], [-0.12, 1.12, -0.1])
  blok(g, verf(KLEUR.nacht, { roughness: 0.15, metalness: 0.2 }), [0.56, 0.42, 0.02], [-0.12, 1.14, 0.13])
  plaat(g, briefje().map, [0.27, 0.27, 0.35], [-0.1, 1.14, 0.146]).rotation.z = -0.05
  blok(g, STOF.beige, [0.62, 0.035, 0.2], [-0.12, 0.808, 0.27])
  for (let r = 0; r < 3; r++) for (let k = 0; k < 11; k++) blok(g, STOF.lijst, [0.042, 0.02, 0.042], [-0.38 + k * 0.052, 0.832, 0.215 + r * 0.052])
  buis(g, STOF.zon, [0.045, 0.04, 0.1], [0.42, 0.84, 0.2])
  const oor = zet(g, new THREE.TorusGeometry(0.03, 0.009, 12, 24), STOF.zon, [0.47, 0.84, 0.2])
  oor.castShadow = false
  bureaulamp(g)
  for (const [i, dik] of [0.05, 0.04, 0.06].entries()) blok(g, [STOF.lijst, STOF.donker, STOF.zon][i], [0.3 - i * 0.03, dik, 0.22], [-0.72, 0.815 + i * 0.05, 0.05]).rotation.y = 0.2 - i * 0.25
}

function bureaulamp(g: THREE.Group) {
  buis(g, STOF.donker, [0.09, 0.1, 0.03], [0.72, 0.805, -0.15])
  buis(g, STOF.metaal, [0.012, 0.012, 0.42], [0.72, 1.02, -0.15])
  const kap = buis(g, STOF.donker, [0.05, 0.14, 0.15], [0.67, 1.27, -0.1])
  kap.rotation.z = -0.35
  const peer = zet(g, new THREE.SphereGeometry(0.045, 20, 14), new THREE.MeshBasicMaterial({ color: '#fff0b8' }), [0.65, 1.21, -0.09])
  peer.castShadow = false
  const licht = new THREE.PointLight('#ffd27a', 1.6, 3.2, 1.8)
  licht.position.set(0.6, 1.12, 0)
  g.add(licht)
}

function schoolmuur(kamer: THREE.Group) {
  const g = new THREE.Group()
  g.position.set(-B, 1.75, -1.25)
  g.rotation.y = Math.PI / 2
  kamer.add(g)
  blok(g, STOF.hout, [2.22, 1.32, 0.05], [0, 0, 0.03])
  plaat(g, schoolbord().map, [2.1, 1.19, 0.3], [0, 0, 0.06])
  blok(g, STOF.hout, [2.1, 0.03, 0.1], [0, -0.68, 0.08])
  blok(g, STOF.lijst, [0.09, 0.018, 0.018], [-0.4, -0.655, 0.09])
  blok(g, STOF.donker, [0.16, 0.05, 0.06], [0.5, -0.64, 0.09])
}

function kastjes(kamer: THREE.Group, lokaal: number) {
  const g = new THREE.Group()
  g.position.set(B, 0, -1.25)
  g.rotation.y = -Math.PI / 2
  kamer.add(g)
  for (let i = 0; i < 4; i++) {
    const x = -0.9 + i * 0.6
    blok(g, i === 1 ? STOF.zon : STOF.donker, [0.58, 1.45, 0.42], [x, 0.76, 0.24])
    for (let k = 0; k < 3; k++) blok(g, STOF.lambri, [0.26, 0.015, 0.01], [x, 1.22 + k * 0.05, 0.452])
    blok(g, STOF.metaal, [0.025, 0.12, 0.03], [x + 0.2, 0.82, 0.46])
  }
  // A ball and a box somebody left on top.
  zet(g, new THREE.SphereGeometry(0.14, 32, 20), STOF.lijst, [0.95, 1.63, 0.22])
  blok(g, STOF.hout, [0.4, 0.2, 0.28], [-0.85, 1.59, 0.22])
  blok(g, STOF.donker, [0.72, 0.48, 0.03], [0, 2.1, 0.02])
  const bord = prent(384, 256, lokaalbord(lokaal))
  plaat(g, bord.map, [0.66, 0.44, 0.3], [0, 2.1, 0.04])
  return bord
}

function rek(kamer: THREE.Group) {
  const g = new THREE.Group()
  g.position.set(2.85, 0, -2.6)
  kamer.add(g)
  blok(g, verf('#24224f', { roughness: 0.45, metalness: 0.3 }), [0.9, 2.05, 0.7], [0, 1.03, 0])
  const lampje = new THREE.MeshBasicMaterial({ color: KLEUR.zon })
  for (let i = 0; i < 8; i++) {
    const y = 0.28 + i * 0.215
    blok(g, STOF.lambri, [0.78, 0.18, 0.03], [0, y, 0.35])
    for (let k = 0; k < 5; k++) if ((i * 3 + k) % 4 !== 0) blok(g, lampje, [0.022, 0.022, 0.01], [-0.32 + k * 0.05, y, 0.368]).castShadow = false
    for (let k = 0; k < 4; k++) blok(g, STOF.donker, [0.08, 0.1, 0.012], [0.02 + k * 0.095, y, 0.366])
  }
}

function aankleding(kamer: THREE.Group) {
  const kleed = zet(kamer, new THREE.CylinderGeometry(1.25, 1.25, 0.02, 64), verf('#4a4880', { roughness: 1 }), [0, 0.01, -0.9])
  kleed.castShadow = false
  const rand = zet(kamer, new THREE.TorusGeometry(1.12, 0.025, 8, 80), STOF.zon, [0, 0.018, -0.9])
  rand.rotation.x = Math.PI / 2
  rand.scale.z = 0.3
  // A stool, a little out of place.
  buis(kamer, STOF.zon, [0.2, 0.2, 0.05], [-1.75, 0.5, -1.55])
  for (let i = 0; i < 3; i++) { const h = (i / 3) * Math.PI * 2; buis(kamer, STOF.metaal, [0.014, 0.014, 0.49], [-1.75 + Math.cos(h) * 0.14, 0.245, -1.55 + Math.sin(h) * 0.14]) }
  // A plant between the lock and the server rack.
  buis(kamer, STOF.lijst, [0.16, 0.12, 0.28], [2.08, 0.14, -2.65])
  const blad = new THREE.SphereGeometry(0.2, 16, 12)
  blad.scale(0.32, 1, 0.1)
  blad.translate(0, 0.24, 0)
  for (let i = 0; i < 11; i++) {
    const m = zet(kamer, blad, STOF.blad, [2.08, 0.26, -2.65])
    m.rotation.set(0.35 + (i % 3) * 0.28, i * 2.4, 0, 'YXZ')
    m.scale.setScalar(0.85 + (i % 4) * 0.16)
  }
}

export const SCHAKELAAR = { afstand: 0.165, x0: 0.98, y: 1.29 }
export const HENDEL_X = 1.86

function slot(kamer: THREE.Group) {
  const z = -D + 0.06
  blok(kamer, STOF.beige, [1.3, 0.78, 0.12], [1.4, 1.42, z])
  blok(kamer, STOF.donker, [0.92, 0.66, 0.02], [1.31, 1.42, z + 0.065])
  const melding = prent(512, 112, scherm('?'))
  plaat(kamer, melding.map, [0.8, 0.13, 0.7], [1.31, 1.655, z + 0.078])
  const kaart = { uit: cijfer('0').map, aan: cijfer('1').map }
  const schakelaars = Array.from({ length: 5 }, (_, i) => {
    const x = SCHAKELAAR.x0 + i * SCHAKELAAR.afstand
    const bit = plaat(kamer, kaart.uit, [0.115, 0.115, 0.55], [x, 1.5, z + 0.078])
    blok(kamer, STOF.metaal, [0.1, 0.19, 0.015], [x, SCHAKELAAR.y, z + 0.08])
    const as = new THREE.Group()
    as.position.set(x, SCHAKELAAR.y, z + 0.08)
    kamer.add(as)
    buis(as, STOF.lijst, [0.024, 0.017, 0.13], [0, 0, 0.065]).rotation.x = Math.PI / 2
    zet(as, new THREE.SphereGeometry(0.029, 20, 14), STOF.lijst, [0, 0, 0.13])
    return { as, bit: bit.material }
  })
  blok(kamer, STOF.metaal, [0.09, 0.42, 0.02], [HENDEL_X, 1.42, z + 0.065])
  const hendel = new THREE.Group()
  hendel.position.set(HENDEL_X, 1.42, z + 0.06)
  kamer.add(hendel)
  buis(hendel, STOF.metaal, [0.018, 0.018, 0.24], [0, 0, 0.12]).rotation.x = Math.PI / 2
  zet(hendel, new THREE.SphereGeometry(0.052, 28, 18), STOF.zon, [0, 0, 0.25])
  const zetBit = (i: number, aan: boolean) => {
    const { bit } = schakelaars[i]
    bit.map = aan ? kaart.aan : kaart.uit
    bit.emissiveMap = bit.map
    bit.emissiveIntensity = aan ? 0.85 : 0.55
  }
  return { schakelaars, hendel, melding, zetBit }
}

function lampen(kamer: THREE.Group) {
  kamer.add(new THREE.HemisphereLight('#cfcaf5', '#6b4a34', 1.15))
  buis(kamer, STOF.donker, [0.012, 0.012, 0.5], [0, H - 0.25, -0.8])
  const kap = zet(kamer, new THREE.ConeGeometry(0.34, 0.26, 40, 1, true), verf(KLEUR.zon, { side: THREE.DoubleSide, roughness: 0.5 }), [0, H - 0.6, -0.8])
  kap.castShadow = false
  zet(kamer, new THREE.SphereGeometry(0.09, 24, 16), new THREE.MeshBasicMaterial({ color: '#fff3cf' }), [0, H - 0.68, -0.8]).castShadow = false
  const plafond = new THREE.SpotLight('#ffe2a8', 34, 9, 1.25, 0.7, 1.6)
  plafond.position.set(0, H - 0.65, -0.8)
  plafond.target.position.set(0, 0, -1.1)
  // Light from the corridor: it falls into the room when the door opens.
  const gang = new THREE.SpotLight('#ffe9b0', 0, 12, 0.6, 0.35, 1.2)
  gang.position.set(0.5, 2.5, -D - 2.6)
  gang.target.position.set(-0.2, 0, 0)
  for (const l of [plafond, gang]) {
    l.castShadow = true
    l.shadow.mapSize.set(1024, 1024)
    l.shadow.bias = -0.0006
    l.shadow.normalBias = 0.02
    l.shadow.radius = 5
    kamer.add(l, l.target)
  }
  return gang
}

export function bouwKamer(lokaal: number) {
  const kamer = new THREE.Group()
  muren(kamer)
  raam(kamer)
  bureau(kamer)
  schoolmuur(kamer)
  rek(kamer)
  aankleding(kamer)
  return { kamer, ...deur(kamer), ...slot(kamer), bord: kastjes(kamer, lokaal), gang: lampen(kamer) }
}
