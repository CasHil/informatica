<script setup lang="ts">
/**
 * Drie rekeningkaarten die berichten krijgen. Elke klik is één bericht dat naar één kaart gaat.
 * De kaart beslist zelf: hij past zijn saldo aan, of hij weigert. Het beeld hangt alleen af van
 * het kliknummer (het saldo is het resultaat van alle berichten tot en met de huidige).
 *
 *   <Berichten />    clicks: 4
 *
 * Klik 1: sam.storten(30). Klik 2: noor.opnemen(50), geweigerd. Klik 3: noor.opnemen(15).
 * Klik 4: sam.opnemen(130), precies het saldo, dus goed.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Bericht = { wie: number; soort: 'storten' | 'opnemen'; bedrag: number }

const props = withDefaults(defineProps<{
  namen?: string[]
  start?: number[]
  berichten?: Bericht[]
  at?: number
}>(), {
  namen: () => ['sam', 'noor', 'daan'],
  start: () => [100, 20, 0],
  berichten: () => [
    { wie: 0, soort: 'storten', bedrag: 30 },
    { wie: 1, soort: 'opnemen', bedrag: 50 },
    { wie: 1, soort: 'opnemen', bedrag: 15 },
    { wie: 0, soort: 'opnemen', bedrag: 130 },
  ],
  at: 1,
})

const { $clicks } = useSlideContext()
const k = computed(() =>
  Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), props.berichten.length))

// Speel alle berichten tot en met de huidige na.
const stand = computed(() => {
  const saldo = [...props.start]
  const log: { tekst: string; ok: boolean }[] = []
  props.berichten.slice(0, k.value).forEach((b) => {
    let ok = true
    if (b.soort === 'storten') saldo[b.wie] += b.bedrag
    else if (b.bedrag > saldo[b.wie]) ok = false
    else saldo[b.wie] -= b.bedrag
    log.push({ tekst: `${props.namen[b.wie]}.${b.soort}(${b.bedrag})`, ok })
  })
  return { saldo, log }
})
const laatste = computed(() => (k.value > 0 ? props.berichten[k.value - 1] : null))
const geweigerd = computed(() => (stand.value.log.length > 0 && !stand.value.log[stand.value.log.length - 1].ok))
</script>

<template>
  <div class="bs">
    <div class="bs-kaarten">
      <div
        v-for="(n, i) in namen"
        :key="n"
        class="bs-kaart"
        :class="{
          'is-doel': laatste && laatste.wie === i,
          'is-nee': laatste && laatste.wie === i && geweigerd,
        }"
      >
        <p class="bs-naam">{{ n }}</p>
        <p class="bs-saldo">{{ stand.saldo[i] }}</p>
        <p class="bs-label">saldo</p>
      </div>
    </div>
    <div class="bs-log">
      <p v-if="stand.log.length === 0" class="bs-leeg">Nog geen berichten.</p>
      <p v-for="(r, i) in stand.log" :key="i" class="bs-regel" :class="{ 'is-nee': !r.ok, 'is-nieuw': i === stand.log.length - 1 }">
        <code>{{ r.tekst }}</code>
        <span>{{ r.ok ? 'gelukt' : 'geweigerd' }}</span>
      </p>
    </div>
  </div>
</template>

<style>
.bs { display: flex; gap: 48px; margin-top: 22px; align-items: flex-start; }
.bs-kaarten { display: flex; gap: 20px; }
.bs-kaart {
  width: 150px; padding: 14px 10px; box-sizing: border-box; text-align: center;
  background: var(--c-sage); border-radius: var(--r-sm);
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.bs-kaart.is-doel { background: var(--c-forest); box-shadow: 0 0 0 4px var(--c-sunflower); }
.bs-kaart.is-doel .bs-naam, .bs-kaart.is-doel .bs-saldo, .bs-kaart.is-doel .bs-label { color: var(--c-cream); }
.bs-kaart.is-nee { background: var(--c-sunflower); }
.bs-kaart.is-nee .bs-naam, .bs-kaart.is-nee .bs-saldo, .bs-kaart.is-nee .bs-label { color: var(--c-ink); }
.bs-naam { margin: 0; font-family: var(--f-mono); font-size: 24px; font-weight: 700; color: var(--c-forest); }
.bs-saldo { margin: 6px 0 0; font-family: var(--f-mono); font-size: 52px; font-weight: 700; line-height: 1; color: var(--c-ink); }
.bs-label { margin: 4px 0 0; font-size: 17px; color: var(--c-forest); }
.bs-log { flex: 1; min-width: 0; }
.bs-regel { display: flex; justify-content: space-between; gap: 16px; margin: 0 0 8px; padding: 6px 12px; font-size: 20px; font-weight: 700; color: var(--c-forest); border-left: 6px solid var(--c-forest); background: var(--c-sage); border-radius: var(--r-sm); }
.bs-regel.is-nee { border-left-color: var(--c-sunflower); background: var(--c-track); color: var(--c-ink); }
.bs-regel.is-nieuw { box-shadow: 0 0 0 3px var(--c-sunflower); }
.bs-regel code { font-family: var(--f-mono); background: transparent; font-size: 20px; }
.bs-leeg { margin: 0; font-size: 20px; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .bs { flex-direction: column; gap: 14px; margin-top: 10px; }
  .bs-kaarten { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 10px; width: 100%; }
  .bs-kaart { width: auto; padding: 10px 6px; }
  .bs-naam { font-size: 20px; }
  .bs-saldo { font-size: 40px; }
  .bs-label { font-size: 16px; }
  .bs-log { width: 100%; }
  .bs-regel { flex-wrap: wrap; gap: 2px 12px; font-size: 18px; }
  .bs-regel code { font-size: 18px; }
}
</style>
