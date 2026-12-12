<script setup lang="ts">
/**
 * Dezelfde winkelmand, drie programma's. Per klik komt één programma in beeld:
 * klik 1 Sam (imperatief: één vakje dat steeds een nieuwe waarde krijgt),
 * klik 2 Noor (functioneel: nieuwe lijsten, niets verandert),
 * klik 3 Daan (objectgeoriënteerd: elk product kent zijn eigen regel),
 * klik 4 de vergelijking. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const k = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

const prijzen = [3, 7, 1, 9]
const na = [3, 6, 1, 8]
const som = [0, 3, 9, 10, 18]
</script>

<template>
  <div class="dw">
    <div class="dw-mand">
      <span class="dw-label">De mand</span>
      <span v-for="(p, i) in prijzen" :key="i" class="dw-vak">{{ p }}</span>
    </div>
    <div class="dw-kolommen">
      <div class="dw-kol" :class="{ 'is-aan': k >= 1, 'is-nu': k === 1 }">
        <h3>Sam</h3>
        <div class="dw-inhoud">
          <p class="dw-uitleg">Eén vakje <b>som</b>, steeds een nieuwe waarde</p>
          <div class="dw-reeks">
            <span v-for="(s, i) in som" :key="i" class="dw-som" :class="{ 'is-oud': i < som.length - 1 }">{{ s }}</span>
          </div>
        </div>
      </div>
      <div class="dw-kol" :class="{ 'is-aan': k >= 2, 'is-nu': k === 2 }">
        <h3>Noor</h3>
        <div class="dw-inhoud">
          <p class="dw-uitleg">Elke stap maakt een <b>nieuwe</b> lijst</p>
          <div class="dw-rij"><span v-for="(p, i) in prijzen" :key="i" class="dw-vak is-klein">{{ p }}</span></div>
          <p class="dw-pijl">met_korting</p>
          <div class="dw-rij"><span v-for="(p, i) in na" :key="i" class="dw-vak is-klein is-nieuw">{{ p }}</span></div>
          <p class="dw-pijl">sum</p>
          <div class="dw-rij"><span class="dw-vak is-klein is-nieuw">18</span></div>
        </div>
      </div>
      <div class="dw-kol" :class="{ 'is-aan': k >= 3, 'is-nu': k === 3 }">
        <h3>Daan</h3>
        <div class="dw-inhoud">
          <p class="dw-uitleg">Elk product kent <b>zijn eigen regel</b> (te_betalen)</p>
          <div class="dw-kaarten">
            <div v-for="(p, i) in prijzen" :key="i" class="dw-kaart">
              <span>prijs {{ p }}</span>
              <b>→ {{ na[i] }}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="dw-onder" :class="{ 'is-aan': k >= 4 }">
      <div><b>Verandert</b> het vakje som</div>
      <div><b>Verandert</b> niets, alleen nieuwe lijsten</div>
      <div><b>Verandert</b> de som; de regel zit bij het product</div>
    </div>
  </div>
</template>

<style>
.dw { display: flex; flex-direction: column; gap: 10px; margin-top: 0; }
.dw-mand { display: flex; align-items: center; gap: 8px; font-size: var(--t-caption); }
.dw-label { font-weight: 700; margin-right: 8px; }
.dw-vak {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 42px; height: 42px; padding: 0 8px;
  background: var(--c-sage); color: var(--c-ink);
  border-radius: var(--r-sm); font-family: var(--f-mono); font-size: 22px; font-weight: 700;
}
.dw-vak.is-klein { min-width: 36px; height: 36px; font-size: 20px; }
.dw-vak.is-nieuw { background: var(--c-sunflower); }
.dw-kolommen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.dw-kol {
  border-radius: var(--r-sm); padding: 10px 14px 14px; min-height: 196px;
  box-shadow: inset 0 0 0 2px var(--c-sage);
}
.dw-kol h3 { font-size: var(--t-heading); margin: 0 0 6px; color: var(--c-forest); }
.dw-inhoud { opacity: 0; transition: opacity 0.35s ease; }
.dw-kol.is-aan .dw-inhoud { opacity: 1; }
.dw-kol.is-nu { box-shadow: inset 0 0 0 3px var(--c-sunflower); }
.slidev-layout p.dw-uitleg { font-size: 20px; line-height: 1.25; margin: 0 0 10px; }
.dw-reeks { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.dw-som {
  font-family: var(--f-mono); font-size: 22px; font-weight: 700;
  background: var(--c-sunflower); border-radius: var(--r-sm); padding: 2px 7px;
}
.dw-som.is-oud { background: var(--c-sage); text-decoration: line-through; color: var(--c-moss); }
.dw-rij { display: flex; gap: 6px; }
.slidev-layout p.dw-pijl {
  font-family: var(--f-mono); font-size: 18px; color: var(--c-moss); margin: 4px 0 4px 4px;
}
.slidev-layout p.dw-pijl::before { content: '↓ '; }
.dw-kaarten { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.dw-kaart {
  display: flex; flex-direction: column; gap: 2px; font-size: 16px;
  background: var(--c-cream); border-radius: var(--r-sm); padding: 6px 8px;
  box-shadow: inset 0 0 0 2px var(--c-moss);
}
.dw-kaart b { font-family: var(--f-mono); font-size: 17px; color: var(--c-forest); }
.dw-onder { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; opacity: 0; transition: opacity 0.35s ease; font-size: 18px; line-height: 1.2; }
.dw-onder.is-aan { opacity: 1; }
.dw-onder > div { padding: 6px 10px; background: var(--c-forest); color: var(--c-cream); border-radius: var(--r-sm); }
@container dia (max-width: 700px) {
  .dw-mand { flex-wrap: wrap; }
  .dw-kolommen, .dw-onder { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  .dw-kol { min-height: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .dw-inhoud, .dw-onder { transition: none; }
}
</style>
