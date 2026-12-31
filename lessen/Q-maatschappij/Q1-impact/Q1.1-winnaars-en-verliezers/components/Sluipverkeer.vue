<script setup lang="ts">
/**
 * De Lindewijk: tien auto's, een hoofdweg en een woonstraat. Een routeapp stuurt
 * bestuurders met de app door de woonstraat zolang dat sneller is. Het beeld hangt alleen af van
 * het kliknummer (0 tot en met 4). Zet `clicks: 4` op de slide.
 *
 * Model: hoofdweg = 10 + 2 x (auto's op de hoofdweg) minuten,
 * woonstraat = 12 + (auto's in de woonstraat) minuten. Een bestuurder met de app kiest de snelste route.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const c = computed(() => Math.min(4, Math.max(0, $clicks.value ?? 0)))

// aantal bestuurders met de app per klik; in de woonstraat zitten er nooit meer dan 6
const apps = [0, 1, 3, 6, 6]
const a = computed(() => apps[c.value])
const zij = computed(() => Math.min(a.value, 6))
const hoofd = computed(() => 10 - zij.value)
const tHoofd = computed(() => 10 + 2 * hoofd.value)
const tZij = computed(() => 12 + zij.value)

const tekst = [
  'Niemand heeft de app. Alle tien rijden over de hoofdweg.',
  'Eén bestuurder krijgt de app en rijdt om.',
  'Drie bestuurders hebben de app.',
  'Zes bestuurders hebben de app. De rit door de woonstraat duurt nu net zo lang als die over de hoofdweg.',
  'Wie won en wie verloor?',
]

// de auto's op de hoofdweg: eerst de bestuurders zonder app
const hoofdAutos = computed(() => Array.from({ length: hoofd.value }, (_, i) => i))
const zijAutos = computed(() => Array.from({ length: zij.value }, (_, i) => i))
</script>

<template>
  <div class="sv">
    <div class="sv-weg">
      <div class="sv-naam">Hoofdweg</div>
      <div class="sv-baan">
        <span v-for="i in hoofdAutos" :key="i" class="sv-auto sv-gewoon" />
      </div>
      <div class="sv-tijd"><b>{{ tHoofd }}</b> min</div>
    </div>
    <div class="sv-weg">
      <div class="sv-naam">Woonstraat</div>
      <div class="sv-baan sv-smal">
        <span v-for="i in zijAutos" :key="i" class="sv-auto sv-app" />
        <span v-if="zij === 0" class="sv-leeg">leeg</span>
      </div>
      <div class="sv-tijd"><template v-if="zij > 0"><b>{{ tZij }}</b> min</template><template v-else>stil</template></div>
    </div>
    <div class="sv-uitleg">
      <span class="sv-leg"><span class="sv-auto sv-gewoon" /> zonder app</span>
      <span class="sv-leg"><span class="sv-auto sv-app" /> met app</span>
      <span class="sv-regel">{{ tekst[c] }}</span>
    </div>
    <div v-if="c === 4" class="sv-balans">
      <div class="sv-rij"><b>Bestuurders</b><span>van 30 naar 18 min</span><i>winnen</i></div>
      <div class="sv-rij sv-verlies"><b>Bewoners van de woonstraat</b><span>van 0 naar 6 auto's langs de deur</span><i>verliezen</i></div>
    </div>
  </div>
</template>

<style>
.sv { display: flex; flex-direction: column; gap: 14px; }
.sv-weg { display: grid; grid-template-columns: 170px 1fr 110px; align-items: center; gap: 14px; }
.sv-naam { font-size: 22px; font-weight: 900; color: var(--c-forest); }
.sv-baan { min-height: 58px; background: var(--c-track); border-radius: var(--r-sm); padding: 8px 12px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.sv-smal { background: var(--c-sage); }
.sv-auto { display: inline-block; width: 40px; height: 28px; border-radius: 8px; }
.sv-gewoon { background: var(--c-forest); }
.sv-app { background: var(--c-sunflower); box-shadow: inset 0 0 0 2px var(--c-forest); }
.sv-leeg { font-size: 18px; color: var(--c-moss); font-weight: 700; }
.sv-tijd { font-size: 22px; color: var(--c-ink); }
.sv-tijd b { font-size: 40px; color: var(--c-forest); }
.sv-uitleg { display: flex; align-items: center; gap: 22px; margin-top: 4px; }
.sv-leg { font-size: 18px; color: var(--c-moss); font-weight: 700; display: inline-flex; align-items: center; gap: 8px; }
.sv-regel { font-size: 24px; line-height: 1.25; color: var(--c-ink); flex: 1; }
.sv-balans { display: flex; flex-direction: column; gap: 8px; animation: sv-in 0.35s ease both; }
.sv-rij { display: grid; grid-template-columns: 300px 1fr 130px; gap: 14px; align-items: center; background: var(--c-track); border-radius: var(--r-sm); padding: 10px 16px; font-size: 22px; }
.sv-rij b { color: var(--c-forest); }
.sv-rij i { font-style: normal; font-weight: 900; color: var(--c-moss); text-align: right; }
.sv-verlies { background: var(--c-sunflower); }
.sv-verlies i, .sv-verlies b { color: var(--c-ink); }
@keyframes sv-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .sv-balans { animation: none; } }
@container dia (max-width: 700px) {
.sv-uitleg { flex-wrap: wrap; gap: 8px 22px; }
.sv-regel { flex: 1 1 100%; }
.sv-rij { grid-template-columns: 1fr auto; row-gap: 2px; }
.sv-rij b { grid-column: 1 / -1; }
}
</style>
