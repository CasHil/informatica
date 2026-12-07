<script setup lang="ts">
/**
 * G1.6: een puzzel met twaalf getallen. Het beeld hangt alleen af van het kliknummer.
 *
 * Fasen (het getal `fase`):
 *   0     de puzzel: zoek een groep met som 267
 *   1     het voorstel van Daan licht op
 *   2-6   het voorstel wordt getal voor getal opgeteld
 *   7     tabel: controleren kost n stappen, alles proberen is nog een vraagteken
 *   8-10  de tabel vult zich, rij voor rij
 *
 * `vast`: toon altijd deze fase (voor een slide zonder klikken).
 * `vanaf`: fase bij klik 0 (de fase wordt dan vanaf + kliknummer).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  vast?: number
  vanaf?: number
}>(), { vanaf: 0 })

const getallen = [57, 90, 31, 96, 49, 72, 39, 85, 64, 78, 95, 70]
const voorstel = [2, 4, 6, 9, 11]
const doel = 267

const { $clicks } = useSlideContext()
const fase = computed(() => props.vast ?? Math.min(10, props.vanaf + ($clicks.value ?? 0)))

/** Hoeveel getallen van het voorstel zijn al opgeteld. */
const opgeteld = computed(() => Math.max(0, Math.min(voorstel.length, fase.value - 1)))
const som = computed(() => voorstel.slice(0, opgeteld.value).reduce((s, i) => s + getallen[i], 0))
const optelling = computed(() =>
  voorstel.slice(0, opgeteld.value).map(i => getallen[i]).join(' + ') + (opgeteld.value > 0 ? ` = ${som.value}` : ''))
const klopt = computed(() => fase.value >= 6)

const nbsp = ' '
const rijen = [
  { n: 12, controleren: 12, proberen: `4${nbsp}096` },
  { n: 20, controleren: 20, proberen: `1${nbsp}048${nbsp}576` },
  { n: 30, controleren: 30, proberen: `1${nbsp}073${nbsp}741${nbsp}824` },
]
</script>

<template>
  <div class="cz">
    <template v-if="fase <= 6">
      <p class="cz-doel">Doel: een groep met som <strong>{{ doel }}</strong></p>
      <div class="cz-rij">
        <div
          v-for="(g, i) in getallen"
          :key="i"
          class="cz-vak"
          :class="{
            'is-voorstel': fase >= 1 && voorstel.includes(i),
            'is-geteld': fase >= 2 && voorstel.indexOf(i) >= 0 && voorstel.indexOf(i) < opgeteld,
          }"
        >{{ g }}</div>
      </div>
      <p v-if="fase >= 1" class="cz-voorstel">Het voorstel van Daan</p>
      <p v-if="fase >= 2" class="cz-som">{{ optelling }}</p>
      <p v-if="klopt" class="cz-klopt">Klopt: {{ som }} is het doel.</p>
    </template>
    <template v-else>
      <table class="cz-tabel">
        <thead>
          <tr><th>getallen</th><th>een voorstel controleren</th><th>alle groepen proberen</th></tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in rijen" :key="r.n">
            <td>{{ r.n }}</td>
            <td>{{ r.controleren }} stappen</td>
            <td :class="{ 'cz-leeg': fase < 8 + i }">{{ fase >= 8 + i ? `${r.proberen} groepen` : '?' }}</td>
          </tr>
        </tbody>
      </table>
    </template>
  </div>
</template>

<style>
.cz { margin-top: 4px; }
.slidev-layout p.cz-doel { font-size: var(--t-body-lg); margin: 0 0 14px; }
.cz-rij { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; max-width: 760px; }
.cz-vak {
  height: 62px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  color: var(--c-ink);
  border-radius: var(--r-sm);
  font-size: 28px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
}
.cz-vak.is-voorstel { background: var(--c-forest); color: var(--c-cream); }
.cz-vak.is-geteld { background: var(--c-sunflower); color: var(--c-ink); transform: translateY(-4px); }
.slidev-layout p.cz-voorstel { font-size: var(--t-caption); color: var(--c-moss); margin: 12px 0 0; }
.slidev-layout p.cz-som { font-size: 34px; font-weight: 700; margin: 10px 0 0; font-variant-numeric: tabular-nums; }
.slidev-layout p.cz-klopt { font-size: var(--t-body-lg); color: var(--c-forest); font-weight: 700; margin: 6px 0 0; }
.cz-tabel { font-size: 26px; margin-top: 8px; }
.cz-tabel th { font-size: 20px; color: var(--c-moss); }
.cz-tabel td { font-variant-numeric: tabular-nums; }
.cz-tabel td.cz-leeg { color: var(--c-moss); }
</style>
