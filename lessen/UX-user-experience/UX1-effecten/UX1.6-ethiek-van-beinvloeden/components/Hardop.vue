<script setup lang="ts">
/**
 * De hardoptoets: vijf verzonnen ontwerpen, één voor één. Klik 0 toont een scherm en de vraag
 * "werkt het nog als de maker het hardop zegt?". De volgende klik laat zien wat de maker dan zegt
 * en of het nog werkt. Onderaan staat een rij uitkomsten die groeit. Het beeld hangt alleen af van
 * het kliknummer. Zet `clicks: 9` op de slide.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Knop = { t: string; klein?: boolean }
type Ontwerp = {
  app: string
  kop: string
  tekst?: string
  badge?: string
  vink?: string
  knoppen: Knop[]
  zegt: string
  werkt: boolean
}

const ontwerpen: Ontwerp[] = [
  {
    app: 'Leerlijn',
    kop: 'Spaans, les 12',
    badge: 'Reeks: 12 dagen',
    knoppen: [{ t: 'Begin de les' }],
    zegt: 'Ik laat zien hoeveel dagen je al volhoudt.',
    werkt: true,
  },
  {
    app: 'Dommel',
    kop: 'Bedtijdherinnering',
    tekst: 'Wil je elke avond een herinnering?',
    knoppen: [{ t: 'Ja, graag' }, { t: 'nee', klein: true }],
    zegt: 'Ik maak Nee klein, zodat je hem over het hoofd ziet.',
    werkt: false,
  },
  {
    app: 'Kletsnet',
    kop: 'Melding',
    badge: '3 nieuwe berichten',
    knoppen: [{ t: 'Openen' }],
    zegt: 'Ik zeg dat je berichten hebt, ook als het alleen reclame is.',
    werkt: false,
  },
  {
    app: 'Dommel',
    kop: '21:00',
    tekst: 'Tijd om te slapen, zoals je zelf instelde.',
    knoppen: [{ t: 'Oké' }],
    zegt: 'Ik herinner je aan wat jij zelf wilde.',
    werkt: true,
  },
  {
    app: 'Klikkoop',
    kop: 'Bijna klaar',
    vink: 'Ja, stuur mij aanbiedingen',
    knoppen: [{ t: 'Bestellen' }],
    zegt: 'Ik vink het alvast aan, want de meesten laten het staan.',
    werkt: false,
  },
]

const { $clicks } = useSlideContext()
const c = computed(() => Math.min(9, Math.max(0, $clicks.value ?? 0)))
const nr = computed(() => Math.floor(c.value / 2))
const onthuld = computed(() => c.value % 2 === 1)
const nu = computed(() => ontwerpen[nr.value])
// Uitkomsten van de ontwerpen die al onthuld zijn (in volgorde van tonen).
const klaar = computed(() => ontwerpen.slice(0, nr.value + (onthuld.value ? 1 : 0)))
</script>

<template>
  <div class="hd">
    <div class="hd-boven">
      <div class="hd-scherm" :key="nr">
        <div class="hd-balk">{{ nu.app }}</div>
        <div class="hd-body">
          <p class="hd-kop">{{ nu.kop }}</p>
          <p v-if="nu.tekst" class="hd-tekst">{{ nu.tekst }}</p>
          <span v-if="nu.badge" class="hd-badge">{{ nu.badge }}</span>
          <p v-if="nu.vink" class="hd-vink"><span class="hd-vak">✓</span>{{ nu.vink }}</p>
          <div class="hd-knoppen">
            <span v-for="(k, i) in nu.knoppen" :key="i" class="hd-knop" :class="{ 'is-klein': k.klein }">{{ k.t }}</span>
          </div>
        </div>
      </div>
      <div class="hd-rechts">
        <p v-if="!onthuld" class="hd-vraag">Werkt het nog als de maker het hardop zegt?</p>
        <template v-else>
          <p class="hd-zegt">De maker zegt: "{{ nu.zegt }}"</p>
          <p class="hd-uitslag" :class="nu.werkt ? 'is-ja' : 'is-nee'">
            {{ nu.werkt ? 'Het werkt nog.' : 'Het werkt niet meer.' }}
          </p>
        </template>
      </div>
    </div>
    <div class="hd-rij">
      <span
        v-for="(o, i) in klaar"
        :key="i"
        class="hd-chip"
        :class="o.werkt ? 'is-ja' : 'is-nee'"
      >{{ o.werkt ? 'werkt nog' : 'werkt niet' }}</span>
    </div>
  </div>
</template>

<style>
.hd { display: flex; flex-direction: column; gap: 22px; margin-top: 6px; }
.hd-boven { display: grid; grid-template-columns: 400px 1fr; gap: 40px; align-items: center; min-height: 310px; }
.hd-scherm { background: #F3EDDD; border-radius: var(--r-sm); overflow: hidden; box-shadow: inset 0 0 0 3px var(--c-forest); animation: hd-in 0.35s ease both; }
.hd-balk { background: var(--c-forest); color: var(--c-cream); font-weight: 900; font-size: 18px; padding: 8px 18px; }
.hd-body { padding: 18px 22px 22px; min-height: 230px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
.slidev-layout p.hd-kop { font-size: 26px; font-weight: 900; margin: 0; color: var(--c-forest); line-height: 1.15; }
.slidev-layout p.hd-tekst { font-size: 21px; margin: 0; line-height: 1.25; }
.hd-badge { background: var(--c-sunflower); color: var(--c-forest-deep); font-weight: 900; font-size: 20px; padding: 4px 12px; border-radius: var(--r-sm); }
.slidev-layout p.hd-vink { font-size: 20px; margin: 0; display: flex; align-items: center; gap: 10px; }
.hd-vak { display: inline-block; width: 24px; height: 24px; line-height: 24px; text-align: center; background: var(--c-forest); color: var(--c-cream); border-radius: 4px; font-size: 18px; font-weight: 900; }
.hd-knoppen { display: flex; align-items: baseline; gap: 22px; margin-top: auto; }
.hd-knop { background: var(--c-forest); color: var(--c-cream); font-weight: 900; font-size: 22px; padding: 10px 22px; border-radius: var(--r-sm); }
.hd-knop.is-klein { background: transparent; color: var(--c-moss); font-weight: 300; font-size: 15px; padding: 0; }
.slidev-layout p.hd-vraag { font-size: 30px; font-weight: 700; line-height: 1.2; margin: 0; color: var(--c-forest); }
.slidev-layout p.hd-zegt { font-size: 26px; line-height: 1.25; margin: 0 0 14px; animation: hd-in 0.35s ease both; }
.slidev-layout p.hd-uitslag { font-size: 32px; font-weight: 900; margin: 0; animation: hd-in 0.35s ease 0.1s both; }
.hd-uitslag.is-ja { color: var(--c-moss); }
.hd-uitslag.is-nee { color: var(--c-forest); background: var(--c-sunflower); display: inline-block; padding: 2px 12px; border-radius: var(--r-sm); }
.hd-rij { display: flex; gap: 12px; min-height: 40px; }
.hd-chip { font-size: 18px; font-weight: 700; padding: 5px 14px; border-radius: var(--r-sm); animation: hd-in 0.35s ease both; }
.hd-chip.is-ja { box-shadow: inset 0 0 0 2px var(--c-moss); color: var(--c-moss); }
.hd-chip.is-nee { background: var(--c-sunflower); color: var(--c-forest-deep); }
@keyframes hd-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .hd-scherm, .hd-zegt, .hd-uitslag, .hd-chip { animation: none !important; } }
@container dia (max-width: 700px) {
.hd-boven { grid-template-columns: 1fr; gap: 20px; min-height: 0; }
.hd-knop.is-klein { font-size: 16px; }
.hd-rij { flex-wrap: wrap; }
}
</style>
