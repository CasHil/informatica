<script setup lang="ts">
/**
 * Een situatie in een tekst, met de gegevens eronder gesorteerd op kaarten, één kaart per ding.
 * Een gegeven in de tekst staat tussen ‹id|tekst›. Zolang het op geen enkele kaart staat, heeft het
 * een stippellijn; zodra het een plek heeft, kleurt het geel. Het beeld hangt alleen af van het kliknummer.
 *
 *   <SituatieKaarten
 *     tekst="‹a|Noor› leent ‹c|fiets 14›."
 *     :kaarten="[{ titel: 'Leerling', vanaf: 1, rijen: [{ k: 'naam', w: 'Noor', id: 'a' }] }]"
 *     :nodigAt="3" doel="Welke fietsen zijn nu uit?" />
 *
 * - `kaarten[].vanaf`: vanaf welke klik de kaart er is. `rijen[].vanaf`: idem voor één rij (standaard die van de kaart).
 * - `rijen[].id`: het gegeven in de tekst waar deze rij bij hoort. Rijen zonder id verwijzen naar een ander ding.
 * - `rijen[].nodig`: false dimt de rij vanaf `nodigAt`. `rijen[].mist`: een gegeven dat het doel nodig heeft
 *   en dat de tekst niet geeft; het verschijnt vanaf `nodigAt` met een vraagteken.
 * Zet `clicks:` op de slide op het hoogste kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Rij { k: string; w: string; id?: string; vanaf?: number; nodig?: boolean; mist?: boolean }
interface Kaart { titel: string; vanaf: number; rijen: Rij[] }

const props = withDefaults(defineProps<{
  tekst: string
  kaarten: Kaart[]
  nodigAt?: number
  doel?: string
}>(), { nodigAt: 99, doel: '' })

const { $clicks } = useSlideContext()
const c = computed(() => $clicks.value ?? 0)
const nodigNu = computed(() => c.value >= props.nodigAt)

const zichtbaar = (kaart: Kaart, rij: Rij) => c.value >= (rij.vanaf ?? kaart.vanaf)
const geplaatst = computed(() => {
  const s = new Set<string>()
  for (const k of props.kaarten) for (const r of k.rijen) if (r.id && zichtbaar(k, r)) s.add(r.id)
  return s
})
const delen = computed(() => {
  const uit: { t: string; id?: string }[] = []
  const re = /‹(\w+)\|([^›]+)›/g
  let laatste = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(props.tekst))) {
    if (m.index > laatste) uit.push({ t: props.tekst.slice(laatste, m.index) })
    uit.push({ t: m[2], id: m[1] })
    laatste = re.lastIndex
  }
  if (laatste < props.tekst.length) uit.push({ t: props.tekst.slice(laatste) })
  return uit
})
</script>

<template>
  <div class="sk">
    <p class="sk-tekst">
      <template v-for="(d, i) in delen" :key="i">
        <span v-if="d.id" class="sk-geg" :class="{ 'is-geplaatst': geplaatst.has(d.id) }">{{ d.t }}</span>
        <template v-else>{{ d.t }}</template>
      </template>
    </p>
    <div class="sk-kaarten">
      <template v-for="(kaart, i) in kaarten" :key="i">
        <div v-if="c >= kaart.vanaf" class="sk-kaart">
          <div class="sk-titel">{{ kaart.titel }}</div>
          <template v-for="(r, j) in kaart.rijen" :key="j">
            <div
              v-if="zichtbaar(kaart, r) && (!r.mist || nodigNu)"
              class="sk-rij"
              :class="{ 'is-gedimd': nodigNu && r.nodig === false, 'is-mist': r.mist }"
            >
              <span class="sk-k">{{ r.k }}</span><span class="sk-w">{{ r.mist ? '?' : r.w }}</span>
            </div>
          </template>
        </div>
      </template>
    </div>
    <p v-if="nodigNu && doel" class="sk-doel">Doel: {{ doel }}</p>
  </div>
</template>

<style>
.slidev-layout p.sk-tekst { font-size: 24px; line-height: 1.5; margin: 6px 0 20px; max-width: 840px; }
.sk-geg { border-bottom: 3px dashed var(--c-moss); padding: 0 2px; font-weight: 700; transition: background 0.3s; }
.sk-geg.is-geplaatst { border-bottom-color: transparent; background: var(--c-sunflower); border-radius: 4px; }
.sk-kaarten { display: flex; gap: 20px; align-items: flex-start; min-height: 190px; }
.sk-kaart { flex: 1 1 0; background: var(--c-track); border-radius: var(--r-sm); padding: 12px 16px; animation: sk-in 0.35s ease both; }
.sk-titel { font-weight: 900; font-size: 22px; color: var(--c-forest); margin-bottom: 6px; }
.sk-rij { display: flex; justify-content: space-between; gap: 12px; font-size: 21px; padding: 2px 0; border-top: 1px solid var(--c-sage); }
.sk-k { color: var(--c-moss); }
.sk-w { font-weight: 700; font-variant-numeric: tabular-nums; text-align: right; }
.sk-rij.is-gedimd .sk-k, .sk-rij.is-gedimd .sk-w { color: var(--c-muted); font-weight: 400; text-decoration: line-through; }
.sk-rij.is-mist .sk-w { color: var(--c-forest); border: 2px dashed var(--c-forest); border-radius: 4px; padding: 0 10px; }
.slidev-layout p.sk-doel { margin-top: 18px; font-size: 24px; font-weight: 700; color: var(--c-forest); }
@keyframes sk-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .sk-kaart { animation: none; } }
@container dia (max-width: 700px) { .sk-kaarten { flex-direction: column; align-items: stretch; min-height: 0; } .sk-kaart { flex: none; } }
</style>
