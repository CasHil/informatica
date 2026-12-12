<script setup lang="ts">
/**
 * Een syntaxdiagram tekenen en er een woord door laten lopen.
 * Ovalen zijn terminals, rechthoeken zijn nonterminals. Een baan is één route van
 * links naar rechts; meer banen onder elkaar zijn keuzes ("of").
 * Een element met `vorm: 'plus'` mag één of meer keer (een lus eronder, eventueel
 * met een element `via` op de terugweg); `vorm: 'ster'` mag nul of meer keer
 * (een lus eronder en een omweg erboven).
 *
 * <Syntaxdiagram
 *   :banen="[{ items: [{ t: 'cijfer', k: 'nt', vorm: 'plus', via: '+' }] }]"
 *   :wandeling="[{ id: '0-0', uit: '3' }, { id: '0-0v', uit: '+' }]"
 * />
 *
 * De id van een element is `<baan>-<plek>`, en `<baan>-<plek>v` voor het via-element.
 * Met `wandeling` doet elke klik één stap en groeit het woord. Zet `clicks:` op de slide
 * gelijk aan het aantal stappen. Zonder `wandeling` is het diagram vast en is geen klik nodig.
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed, inject, ref, type Ref } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Item { t: string; k?: 't' | 'nt'; vorm?: 'plus' | 'ster'; via?: string; viaK?: 't' | 'nt' }
interface Baan { items: Item[] }
interface Stap { id: string; uit: string }

const props = withDefaults(defineProps<{
  banen: Baan[]
  wandeling?: Stap[]
  /** Maximale breedte in px. */
  breed?: number
  toonWoord?: boolean
  /** Vergroting van het diagram ten opzichte van zijn eigen maat. */
  schaal?: number
}>(), { wandeling: () => [], breed: 860, toonWoord: true, schaal: 1.25 })

const stageBreedte = inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
const { $clicks } = useSlideContext()
const k = computed(() => Math.min($clicks.value ?? 0, props.wandeling.length))
const nu = computed(() => (k.value > 0 ? props.wandeling[k.value - 1].id : ''))
const bezocht = computed(() => new Set(props.wandeling.slice(0, Math.max(0, k.value - 1)).map((s) => s.id)))
const woord = computed(() => props.wandeling.slice(0, k.value).map((s) => s.uit).join(''))

const H = 44
const GAP = 56
const X0 = 78
const breedteVan = (t: string, soort: 't' | 'nt') =>
  soort === 'nt' ? Math.max(76, t.length * 14 + 32) : Math.max(52, t.length * 17 + 30)

const layout = computed(() => {
  let y = 10
  const banen = props.banen.map((b, bi) => {
    const heeftSter = b.items.some((i) => i.vorm === 'ster')
    const heeftLus = b.items.some((i) => i.vorm)
    const top = heeftSter ? 56 : 14
    const bodem = heeftLus ? 80 : 14
    const cy = y + top + H / 2
    let x = X0 + GAP / 2
    const items = b.items.map((it, ii) => {
      const soort = it.k ?? 'nt'
      const w = breedteVan(it.t, soort)
      const via = it.via != null ? { t: it.via, w: breedteVan(it.via, it.viaK ?? 't'), soort: it.viaK ?? 't' } : null
      const uit = { ...it, soort, w, x, id: `${bi}-${ii}`, via }
      x += w + GAP
      return uit
    })
    const eind = x - GAP / 2
    y += top + H + bodem
    return { items, cy, eind }
  })
  const rechts = Math.max(...banen.map((b) => b.eind))
  const breedte = rechts + (banen.length > 1 ? 120 : 80)
  return { banen, breedte, hoogte: y, rechts }
})

const midY = computed(() => {
  const b = layout.value.banen
  return (b[0].cy + b[b.length - 1].cy) / 2
})

const stateClass = (id: string) => ({ 'is-nu': nu.value === id, 'is-bezocht': bezocht.value.has(id) && nu.value !== id })
const lusR = 30
const lusDy = 52
const ster = 46
const markerId = `sd-pijl-${Math.floor(Math.random() * 1e6)}`
</script>

<template>
  <div class="sd" :style="{ width: `${Math.min(breed, layout.breedte * schaal, stageBreedte - 40)}px` }">
    <svg :viewBox="`0 0 ${layout.breedte} ${layout.hoogte}`" class="sd-svg">
      <defs>
        <marker :id="markerId" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" class="sd-kop" />
        </marker>
      </defs>
      <!-- in en uit -->
      <template v-if="layout.banen.length === 1">
        <line :x1="8" :y1="layout.banen[0].cy" :x2="X0" :y2="layout.banen[0].cy" class="sd-lijn" />
        <line :x1="layout.banen[0].eind" :y1="layout.banen[0].cy" :x2="layout.rechts + 56" :y2="layout.banen[0].cy" class="sd-lijn" :marker-end="`url(#${markerId})`" />
      </template>
      <template v-else>
        <line :x1="8" :y1="midY" :x2="40" :y2="midY" class="sd-lijn" />
        <line :x1="40" :y1="layout.banen[0].cy" :x2="40" :y2="layout.banen[layout.banen.length - 1].cy" class="sd-lijn" />
        <line :x1="layout.rechts + 20" :y1="layout.banen[0].cy" :x2="layout.rechts + 20" :y2="layout.banen[layout.banen.length - 1].cy" class="sd-lijn" />
        <line :x1="layout.rechts + 20" :y1="midY" :x2="layout.rechts + 76" :y2="midY" class="sd-lijn" :marker-end="`url(#${markerId})`" />
        <template v-for="(b, bi) in layout.banen" :key="'k' + bi">
          <line :x1="40" :y1="b.cy" :x2="X0" :y2="b.cy" class="sd-lijn" />
          <line :x1="b.eind" :y1="b.cy" :x2="layout.rechts + 20" :y2="b.cy" class="sd-lijn" />
        </template>
      </template>

      <!-- banen -->
      <g v-for="(b, bi) in layout.banen" :key="bi">
        <!-- hoofdlijn met pijlen -->
        <line
          v-for="(it, ii) in b.items"
          :key="'p' + ii"
          :x1="ii === 0 ? X0 : b.items[ii - 1].x + b.items[ii - 1].w"
          :y1="b.cy"
          :x2="it.x"
          :y2="b.cy"
          class="sd-lijn"
          :marker-end="`url(#${markerId})`"
        />
        <line
          :x1="b.items[b.items.length - 1].x + b.items[b.items.length - 1].w"
          :y1="b.cy"
          :x2="b.eind"
          :y2="b.cy"
          class="sd-lijn"
        />
        <!-- lussen en omwegen -->
        <template v-for="it in b.items" :key="'l' + it.id">
          <template v-if="it.vorm">
            <path
              :d="`M ${it.x + it.w + GAP / 2},${b.cy} Q ${it.x + it.w + GAP / 2},${b.cy + lusDy} ${it.x + it.w + GAP / 2 - lusR},${b.cy + lusDy} L ${it.x - GAP / 2 + lusR},${b.cy + lusDy} Q ${it.x - GAP / 2},${b.cy + lusDy} ${it.x - GAP / 2},${b.cy}`"
              class="sd-lijn sd-lus"
              :marker-end="`url(#${markerId})`"
            />
          </template>
          <path
            v-if="it.vorm === 'ster'"
            :d="`M ${it.x - GAP / 2},${b.cy} Q ${it.x - GAP / 2},${b.cy - ster} ${it.x - GAP / 2 + lusR},${b.cy - ster} L ${it.x + it.w + GAP / 2 - lusR},${b.cy - ster} Q ${it.x + it.w + GAP / 2},${b.cy - ster} ${it.x + it.w + GAP / 2},${b.cy}`"
            class="sd-lijn sd-lus"
            :marker-end="`url(#${markerId})`"
          />
        </template>
        <!-- elementen -->
        <template v-for="it in b.items" :key="'e' + it.id">
          <g :class="['sd-el', it.soort === 'nt' ? 'is-nt' : 'is-t', stateClass(it.id)]">
            <rect
              :x="it.x"
              :y="b.cy - H / 2"
              :width="it.w"
              :height="H"
              :rx="it.soort === 'nt' ? 6 : H / 2"
            />
            <text :x="it.x + it.w / 2" :y="b.cy + 7" text-anchor="middle">{{ it.t }}</text>
          </g>
          <g
            v-if="it.via"
            :class="['sd-el', it.via.soort === 'nt' ? 'is-nt' : 'is-t', stateClass(it.id + 'v')]"
          >
            <rect
              :x="it.x + it.w / 2 - it.via.w / 2"
              :y="b.cy + lusDy - 20"
              :width="it.via.w"
              height="40"
              :rx="it.via.soort === 'nt' ? 6 : 20"
            />
            <text :x="it.x + it.w / 2" :y="b.cy + lusDy + 7" text-anchor="middle">{{ it.via.t }}</text>
          </g>
        </template>
      </g>
    </svg>
    <p v-if="wandeling.length && toonWoord" class="sd-woord">
      <span class="sd-etiket">Woord:</span>
      <span class="sd-tekst">{{ woord }}</span>
    </p>
  </div>
</template>

<style>
.sd-svg { width: 100%; height: auto; display: block; }
.sd-lijn { stroke: var(--c-forest); stroke-width: 2.5; fill: none; }
.sd-kop { fill: var(--c-forest); }
.sd-el rect { fill: var(--c-cream); stroke: var(--c-forest); stroke-width: 2.5; transition: fill 0.25s ease; }
.sd-el.is-t rect { fill: var(--c-sage); stroke: var(--c-sage); }
.sd-el text { font-size: 22px; font-weight: 700; fill: var(--c-ink); font-family: var(--f-sans); }
.sd-el.is-t text { font-family: var(--f-mono); font-size: 24px; }
.sd-el.is-bezocht rect { fill: var(--c-moss); stroke: var(--c-moss); }
.sd-el.is-bezocht text { fill: var(--c-cream); }
.sd-el.is-nu rect { fill: var(--c-sunflower); stroke: var(--c-sunflower); }
.slidev-layout p.sd-woord { margin: 6px 0 0; display: flex; gap: 14px; align-items: baseline; }
.sd-etiket { font-size: 24px; color: var(--c-moss); }
.sd-tekst { font-family: var(--f-mono); font-size: 48px; font-weight: 700; min-width: 40px; min-height: 58px; }
</style>
