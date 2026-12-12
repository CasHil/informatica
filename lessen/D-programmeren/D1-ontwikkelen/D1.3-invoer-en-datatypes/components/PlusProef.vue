<script setup lang="ts">
/**
 * Wat doet + met twee waarden? Drie proeven onder elkaar: getal + getal,
 * tekst + tekst en tekst + getal. Eerst voorspellen, dan kijken:
 * een proef verschijnt met een vraagteken, de klik erna toont de uitkomst.
 * Het beeld hangt alleen af van het kliknummer.
 *
 * Klik 0: proef 1 met vraagteken. Klik 1: uitkomst 1. Klik 2: proef 2. Klik 3: uitkomst 2.
 * Klik 4: proef 3. Klik 5: uitkomst 3. Zet dus `clicks: 5` op de slide.
 *
 * Tekst schrijf je met aanhalingstekens erin: { a: '"5"', b: '"3"', uit: '"53"' }.
 * Een proef die niet kan: { a: '"5"', b: 3, fout: 'TypeError' }.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

interface Proef {
  a: string | number
  b: string | number
  uit?: string | number
  fout?: string
  regel: string
}

const props = withDefaults(defineProps<{ proeven?: Proef[]; at?: number }>(), {
  proeven: () => [
    { a: 5, b: 3, uit: 8, regel: 'optellen' },
    { a: '"5"', b: '"3"', uit: '"53"', regel: 'aan elkaar plakken' },
    { a: '"5"', b: 3, fout: 'TypeError', regel: 'dat kan niet' },
  ],
  at: 1,
})

const { $clicks } = useSlideContext()
const stap = computed(() => Math.max(0, ($clicks.value ?? 0) - props.at + 1))

function soort(w: string | number) {
  if (typeof w === 'string') return 'str'
  return Number.isInteger(w) ? 'int' : 'float'
}
</script>

<template>
  <div class="pp">
    <div
      v-for="(p, i) in proeven"
      :key="i"
      class="pp-rij"
      :class="{ 'is-aan': stap >= 2 * i, 'is-open': stap >= 2 * i + 1, 'is-nu': stap === 2 * i + 1 }"
    >
      <span class="pp-waarde" :class="`is-${soort(p.a)}`">{{ p.a }}<small>{{ soort(p.a) }}</small></span>
      <span class="pp-teken">+</span>
      <span class="pp-waarde" :class="`is-${soort(p.b)}`">{{ p.b }}<small>{{ soort(p.b) }}</small></span>
      <span class="pp-teken">→</span>
      <span class="pp-uitkomst">
        <span class="pp-vraag">?</span>
        <span v-if="p.fout" class="pp-waarde is-fout">{{ p.fout }}</span>
        <span v-else class="pp-waarde is-uit" :class="`is-${soort(p.uit!)}`">{{ p.uit }}<small>{{ soort(p.uit!) }}</small></span>
      </span>
      <span class="pp-regel">{{ p.regel }}</span>
    </div>
  </div>
</template>

<style>
.pp { display: flex; flex-direction: column; gap: 44px; margin-top: 30px; }
.pp-rij {
  display: grid;
  grid-template-columns: 120px 34px 120px 40px 200px 1fr;
  align-items: center;
  column-gap: 12px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.pp-rij.is-aan { opacity: 1; transform: none; }
.pp-teken { font-size: 30px; font-weight: 700; color: var(--c-moss); text-align: center; }
.pp-waarde {
  position: relative;
  font-family: var(--f-mono);
  font-size: 32px;
  font-weight: 700;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--r-sm);
  color: var(--c-ink);
  box-shadow: inset 0 0 0 3px var(--c-forest);
}
/* Tekst is een gevuld vakje, een getal een open vakje: je ziet het verschil ook zonder de aanhalingstekens te lezen. */
.pp-waarde.is-str { background: var(--c-sage); box-shadow: none; }
.pp-waarde small {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 15px;
  font-weight: 400;
  color: var(--c-moss);
  line-height: 1.4;
}
.pp-uitkomst { position: relative; height: 60px; }
.pp-uitkomst > * { position: absolute; inset: 0; transition: opacity 0.3s ease; }
.pp-vraag {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  font-weight: 900;
  color: var(--c-moss);
  border-radius: var(--r-sm);
  box-shadow: inset 0 0 0 2px var(--c-sage);
}
.pp-uitkomst .pp-waarde { opacity: 0; }
.pp-rij.is-open .pp-vraag { opacity: 0; }
.pp-rij.is-open .pp-uitkomst .pp-waarde { opacity: 1; }
.pp-rij.is-nu .pp-waarde.is-uit { background: var(--c-sunflower); box-shadow: none; }
.pp-waarde.is-fout { background: var(--c-forest); color: var(--c-cream); box-shadow: none; font-size: 24px; }
.pp-regel {
  font-size: 24px;
  color: var(--c-ink);
  padding-left: 16px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.pp-rij.is-open .pp-regel { opacity: 1; }

/* Telefoon: de regel komt onder de som; typenamen en alle tekst minstens 16px. */
@container dia (max-width: 700px) {
  .pp { gap: 52px; }
  .pp-rij { grid-template-columns: minmax(0, 1fr) 24px minmax(0, 1fr) 24px minmax(0, 1.2fr); column-gap: 6px; row-gap: 30px; }
  .pp-waarde { font-size: 28px; }
  .pp-waarde.is-fout { font-size: 20px; }
  .pp-waarde small { font-size: 16px; }
  .pp-teken { font-size: 26px; }
  .pp-regel { grid-column: 1 / -1; padding-left: 0; font-size: 22px; margin-top: -14px; }
}
</style>
