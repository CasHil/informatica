<script setup lang="ts">
/**
 * Dezelfde vraag op twee manieren: links zeg je HOE (stap voor stap, met een vakje dat verandert),
 * rechts zeg je WAT (één zin). Eén klik per stap links; de laatste klik laat rechts het antwoord zien.
 * Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks:` op de slide gelijk aan het aantal prijzen + 1 (standaard 7).
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  prijzen?: number[]
  at?: number
}>(), {
  prijzen: () => [14, 9, 21, 6, 17, 11],
  at: 1,
})

const { $clicks } = useSlideContext()
const n = computed(() => props.prijzen.length)
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), n.value + 1))

/** Per stap: wat er in het vakje staat en wat de robot zegt. */
const beelden = computed(() => {
  const uit: { vakje: number | null; regel: string }[] = []
  let laagste: number | null = null
  for (const p of props.prijzen) {
    if (laagste === null) {
      laagste = p
      uit.push({ vakje: laagste, regel: `${p}: de eerste. Onthouden.` })
    }
    else if (p < laagste) {
      uit.push({ vakje: p, regel: `${p} is lager dan ${laagste}. Onthouden.` })
      laagste = p
    }
    else {
      uit.push({ vakje: laagste, regel: `${p} is niet lager. Vakje blijft ${laagste}.` })
    }
  }
  return uit
})

const huidig = computed(() => (stap.value >= 1 ? Math.min(stap.value, n.value) - 1 : -1))
const vakje = computed(() => (huidig.value >= 0 ? beelden.value[huidig.value].vakje : null))
const regels = computed(() => beelden.value.slice(0, Math.max(0, Math.min(stap.value, n.value))).map(b => b.regel))
const antwoord = computed(() => Math.min(...props.prijzen))
const klaar = computed(() => stap.value > n.value)
</script>

<template>
  <div class="tm">
    <div class="tm-rij">
      <div
        v-for="(p, i) in prijzen"
        :key="i"
        class="tm-prijs"
        :class="{ 'is-nu': i === huidig && !klaar, 'is-klaar': i < huidig }"
      >
        {{ p }}
      </div>
    </div>
    <div class="tm-kolommen">
      <div class="tm-kolom">
        <h3>Jij zegt hoe</h3>
        <div class="tm-vakje">
          <span class="tm-label">onthouden</span>
          <span class="tm-waarde">{{ vakje ?? '' }}</span>
        </div>
        <ol class="tm-regels">
          <li v-for="(r, i) in regels" :key="i" :class="{ 'is-nu': i === huidig }">{{ r }}</li>
        </ol>
      </div>
      <div class="tm-kolom tm-wat" :class="{ 'is-aan': klaar }">
        <h3>Jij zegt wat</h3>
        <p class="tm-zin">&ldquo;Geef de laagste prijs.&rdquo;</p>
        <div class="tm-antwoord">{{ antwoord }}</div>
      </div>
    </div>
  </div>
</template>

<style>
.tm { margin-top: 6px; }
.tm-rij { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; max-width: 560px; }
.tm-prijs {
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sage);
  border-radius: var(--r-sm);
  font-size: 24px;
  font-weight: 700;
  color: var(--c-ink);
  font-variant-numeric: tabular-nums;
  transition: background-color 0.3s ease, transform 0.3s ease, opacity 0.3s ease;
}
.tm-prijs.is-klaar { background: var(--c-cream); color: #5f5d84; outline: 2px dashed #5f5d84; outline-offset: -2px; }
.tm-prijs.is-nu { background: var(--c-forest); color: var(--c-cream); transform: translateY(-4px); }
.tm-kolommen { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s-gap); margin-top: 16px; }
.tm-kolom h3 { font-size: var(--t-heading); margin: 0 0 8px; color: var(--c-forest); }
.tm-vakje { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.tm-label { font-size: 20px; color: var(--c-moss); font-weight: 700; }
.tm-waarde {
  min-width: 64px;
  height: 46px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 3px solid var(--c-forest);
  border-radius: var(--r-sm);
  font-size: 24px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.slidev-layout ol.tm-regels { list-style: none; padding-left: 0; margin: 0; }
.slidev-layout ol.tm-regels > li { font-size: 19px; line-height: 1.25; margin: 2px 0; padding-left: 0; color: var(--c-moss); }
.slidev-layout ol.tm-regels > li.is-nu { color: var(--c-ink); font-weight: 700; }
.tm-wat { opacity: 0; transition: opacity 0.5s ease; }
.tm-wat.is-aan { opacity: 1; }
.slidev-layout p.tm-zin { font-size: var(--t-body); margin: 0 0 12px; }
.tm-antwoord {
  width: 90px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-sunflower);
  border-radius: var(--r-sm);
  font-size: 28px;
  font-weight: 700;
  color: var(--c-ink);
}
</style>
