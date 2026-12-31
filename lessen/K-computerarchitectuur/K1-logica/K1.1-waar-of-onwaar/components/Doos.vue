<script setup lang="ts">
/**
 * K1.1: een doos met schakelaars en een lamp waarvan de regel verborgen is. De docent
 * (of een leerling) zet de schakelaars om; onder de doos komt per geprobeerde stand een
 * regel in het logboek. Dit onderdeel is interactief en hangt niet aan het kliknummer.
 *
 *   <Doos soort="AND" naam="Doos 1" />   (soort: AND, OR of NOT; de klas ziet de soort niet)
 */
import { computed, ref } from 'vue'

const props = defineProps<{ soort: 'AND' | 'OR' | 'NOT'; naam: string }>()
const aantal = computed(() => (props.soort === 'NOT' ? 1 : 2))
const stand = ref<boolean[]>([false, false])
const gedaan = ref<Record<string, boolean>>({})
function begin() { gedaan.value = { [sleutel([false, false])]: uit([false, false]) } }

function uit(s: boolean[]): boolean {
  if (props.soort === 'AND') return s[0] && s[1]
  if (props.soort === 'OR') return s[0] || s[1]
  return !s[0]
}
const lamp = computed(() => uit(stand.value))
const sleutel = (s: boolean[]) => s.slice(0, aantal.value).map(b => (b ? '1' : '0')).join('')

function zet(i: number) {
  const s = [...stand.value]
  s[i] = !s[i]
  stand.value = s
  gedaan.value = { ...gedaan.value, [sleutel(s)]: uit(s) }
}
function wis() {
  stand.value = [false, false]
  begin()
}
begin()
const rijen = computed(() => {
  const r: string[] = []
  for (let i = 0; i < 2 ** aantal.value; i++) {
    r.push(i.toString(2).padStart(aantal.value, '0'))
  }
  return r
})
const namen = ['A', 'B']
</script>

<template>
  <div class="dz">
    <div class="dz-kop">{{ naam }}</div>
    <div class="dz-doos">
      <div class="dz-schakelaars">
        <button v-for="i in aantal" :key="i" class="dz-knop" :class="{ 'is-aan': stand[i - 1] }" @click="zet(i - 1)">
          {{ namen[i - 1] }} = {{ stand[i - 1] ? 1 : 0 }}
        </button>
      </div>
      <div class="dz-lamp" :class="{ 'is-aan': lamp }">{{ lamp ? 1 : 0 }}</div>
    </div>
    <table class="dz-log">
      <thead><tr><th v-for="i in aantal" :key="i">{{ namen[i - 1] }}</th><th>lamp</th></tr></thead>
      <tbody>
        <tr v-for="r in rijen" :key="r">
          <td v-for="(c, ci) in r.split('')" :key="ci">{{ c }}</td>
          <td class="dz-uit">{{ r in gedaan ? (gedaan[r] ? 1 : 0) : '?' }}</td>
        </tr>
      </tbody>
    </table>
    <button class="les-knop is-stil" @click="wis">Wis</button>
  </div>
</template>

<style>
.dz { width: 270px; text-align: center; }
.dz-kop { font-weight: 700; font-size: 24px; color: var(--c-forest); margin-bottom: 8px; }
.dz-doos { background: var(--c-forest); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.dz-schakelaars { display: flex; gap: 10px; }
.dz-knop { font-family: var(--f-sans); font-size: 18px; font-weight: 700; border: 0; border-radius: 6px; padding: 8px 12px; cursor: pointer; background: var(--c-sage); color: var(--c-forest); }
.dz-knop.is-aan { background: var(--c-sunflower); color: var(--c-ink); }
.dz-lamp { width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 700; background: var(--c-forest-deep); color: var(--c-sage); box-shadow: inset 0 0 0 3px var(--c-moss); transition: background-color 0.2s ease; }
.dz-lamp.is-aan { background: var(--c-sunflower); color: var(--c-ink); box-shadow: 0 0 0 6px color-mix(in srgb, var(--c-sunflower) 35%, transparent); }
.dz-log { margin: 6px auto 4px !important; font-size: 19px !important; }
.dz-log th, .dz-log td { text-align: center !important; padding: 0 14px !important; }
.dz-log td.dz-uit { font-weight: 700; color: var(--c-forest); }
</style>
