<script setup lang="ts">
/**
 * Een gesprek tussen een klant en een server als rij berichten tussen twee lijnen.
 * Elke klik laat één bericht verschijnen; de pijl wijst naar de ontvanger. Wie aan de beurt is
 * (de afzender van het volgende bericht) licht op boven zijn lijn. Een bericht met `fout: true`
 * wordt zonnebloemgeel. Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op de slide
 * gelijk aan het aantal berichten.
 *
 *   <Gesprek :berichten="[{ van: 'klant', tekst: 'HOI Sam' }, { van: 'server', tekst: 'OK' }]" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Bericht = { van: 'klant' | 'server'; tekst: string; fout?: boolean }

const props = withDefaults(defineProps<{
  berichten: Bericht[]
  at?: number
  /** Toon de beurtaanwijzing boven de lijnen. */
  beurt?: boolean
}>(), { at: 1, beurt: true })

const { $clicks } = useSlideContext()
const zichtbaar = computed(() => Math.min(props.berichten.length, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const volgende = computed(() => props.berichten[zichtbaar.value]?.van ?? null)
</script>

<template>
  <div class="gs">
    <div class="gs-kop">
      <span class="gs-naam" :class="{ 'is-beurt': beurt && volgende === 'klant' }">Klant</span>
      <span class="gs-naam" :class="{ 'is-beurt': beurt && volgende === 'server' }">Server</span>
    </div>
    <div class="gs-rijen">
      <div class="gs-lijn gs-l1" />
      <div class="gs-lijn gs-l2" />
      <div
        v-for="(b, i) in berichten"
        :key="i"
        class="gs-rij"
        :class="[b.van === 'klant' ? 'is-rechts' : 'is-links', { 'is-open': zichtbaar > i, 'is-nu': zichtbaar === i + 1, 'is-fout': b.fout }]"
      >
        <span class="gs-nr">{{ i + 1 }}</span>
        <span class="gs-pijl">
          <span class="gs-tekst">{{ b.tekst }}</span>
        </span>
      </div>
    </div>
  </div>
</template>

<style>
.gs { margin-top: 10px; width: 760px; }
.gs-kop { display: grid; grid-template-columns: 1fr 1fr; margin-left: 40px; margin-right: 40px; }
.gs-naam {
  justify-self: center;
  font-size: 24px;
  font-weight: 900;
  color: var(--c-forest);
  padding: 4px 22px;
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
  transition: background-color 0.3s ease;
}
.gs-naam.is-beurt { background: var(--c-sunflower); box-shadow: none; }
.gs-rijen { position: relative; margin-top: 8px; }
.gs-lijn { position: absolute; top: 0; bottom: 0; width: 3px; background: var(--c-sage); }
.gs-l1 { left: 25%; }
.gs-l2 { left: 75%; }
.gs-rij {
  position: relative;
  height: 46px;
  display: flex;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.gs-rij.is-open { opacity: 1; }
.gs-nr { width: 40px; font-size: 20px; font-weight: 900; color: var(--c-moss); }
.gs-pijl {
  position: relative;
  margin-left: calc(25% - 40px);
  width: 50%;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 3px solid var(--c-forest);
  box-sizing: border-box;
}
.gs-rij.is-rechts .gs-pijl::after,
.gs-rij.is-links .gs-pijl::before {
  content: '';
  position: absolute;
  bottom: -9px;
  border: 7px solid transparent;
}
.gs-rij.is-rechts .gs-pijl::after { right: -3px; border-left: 12px solid var(--c-forest); border-right: 0; }
.gs-rij.is-links .gs-pijl::before { left: -3px; border-right: 12px solid var(--c-forest); border-left: 0; }
.gs-tekst {
  font-family: var(--f-mono);
  font-size: 22px;
  font-weight: 700;
  background: var(--c-cream);
  padding: 0 10px;
  border-radius: 4px;
  position: relative;
  top: 2px;
}
.gs-rij.is-nu .gs-tekst { background: var(--c-sunflower); }
.gs-rij.is-fout .gs-tekst { background: var(--c-sunflower); box-shadow: inset 0 0 0 2px var(--c-ink); }
@container dia (max-width: 700px) {
  .gs { width: 100%; }
  .gs-kop { margin-left: 24px; margin-right: 24px; }
  .gs-rij { height: auto; min-height: 46px; }
  .gs-nr { width: 24px; font-size: 16px; }
  .gs-pijl { margin-left: calc(25% - 24px); height: auto; min-height: 40px; }
  .gs-tekst { font-size: 16px; white-space: normal; overflow-wrap: anywhere; line-height: 1.15; text-align: center; }
}
</style>
