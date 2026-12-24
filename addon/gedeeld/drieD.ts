import { inject, onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export function useTempo() {
  return inject<Ref<number>>(Symbol.for('vis-snelheid'), ref(1))
}

export function useKlok() {
  const tempo = useTempo()
  let tijd = 0
  let vorige = performance.now()
  return () => {
    const nu = performance.now()
    tijd += (nu - vorige) * tempo.value
    vorige = nu
    return tijd
  }
}

interface Toneel {
  el: HTMLDivElement
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
  stil: boolean
  opruimen: (() => void)[]
  draaibaar: (camera: THREE.Camera) => OrbitControls
}

function maakRenderer() {
  try {
    return new THREE.WebGLRenderer({ antialias: true, alpha: true })
  } catch {
    return undefined
  }
}

function ruimOp(scene: THREE.Scene) {
  scene.traverse((o) => {
    const { geometry, material } = o as THREE.Mesh
    geometry?.dispose()
    for (const m of [material ?? []].flat()) {
      if ('map' in m) (m.map as THREE.Texture | null)?.dispose()
      m.dispose()
    }
  })
}

export function useToneel(doek: Ref<HTMLDivElement | undefined>, bouw: (toneel: Toneel) => () => void) {
  const opruimen: (() => void)[] = []

  onMounted(() => {
    const el = doek.value
    if (!el) return
    const renderer = maakRenderer()
    if (!renderer) {
      el.dataset.geenWebgl = '1'
      return
    }
    const stil = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    el.append(renderer.domElement)

    const scene = new THREE.Scene()
    const draaibaar = (camera: THREE.Camera) => {
      const controls = new OrbitControls(camera, renderer.domElement)
      controls.enableDamping = !stil
      controls.enablePan = false
      opruimen.push(() => controls.dispose())
      return controls
    }
    const teken = bouw({ el, renderer, scene, stil, opruimen, draaibaar })

    let zichtbaar = true
    let frame = 0
    const loop = () => {
      frame = requestAnimationFrame(loop)
      if (zichtbaar) teken()
    }
    loop()
    const kijker = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting })
    kijker.observe(el)
    opruimen.push(() => {
      cancelAnimationFrame(frame)
      kijker.disconnect()
      ruimOp(scene)
      renderer.dispose()
      renderer.domElement.remove()
    })
  })

  onBeforeUnmount(() => opruimen.forEach((f) => f()))
}

export function opDoek(punt: THREE.Vector3, camera: THREE.Camera, breed: number, hoog: number) {
  const v = punt.clone().project(camera)
  return { x: (v.x * 0.5 + 0.5) * breed, y: (-v.y * 0.5 + 0.5) * hoog, z: v.z }
}
