<script setup lang="ts">
/**
 * Twee functies die elk los werken maar niet bij elkaar passen: de een geeft een tekst terug,
 * de ander verwacht een getal. Klik 1: ze worden gekoppeld en de stekker past niet in het stopcontact.
 * Klik 2: de foutmelding. Klik 3: de functiekaart die het vooraf had afgesproken, en de gerepareerde functie.
 * Het beeld hangt alleen af van het kliknummer.
 *
 *   <Passen />        zet `clicks: 3` op de slide
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 3))
const links = computed(() => [
  'def tel_komers(spelers):',
  '    n = 0',
  '    for speler in spelers:',
  '        if speler["status"] == "komt":',
  '            n += 1',
  stap.value >= 3 ? '    return n' : '    return str(n) + " spelers komen"',
].join('\n'))
const rechts = 'def genoeg_spelers(aantal, minimum):\n    return aantal >= minimum'
</script>

<template>
  <div class="ps">
    <div class="ps-rij">
      <div class="ps-kolom is-links">
        <div class="ps-naam">Yara typte</div>
        <pre class="ps-code">{{ links }}</pre>
        <div class="ps-chip" :class="{ 'is-aan': stap >= 1, 'is-goed': stap >= 3 }">
          eruit: {{ stap >= 3 ? 'getal' : 'tekst' }}
        </div>
      </div>
      <div class="ps-kolom is-rechts">
        <div class="ps-naam">Daan typte</div>
        <pre class="ps-code">{{ rechts }}</pre>
        <div class="ps-chip" :class="{ 'is-aan': stap >= 1, 'is-goed': stap >= 3 }">erin: getal</div>
      </div>
    </div>
    <pre class="ps-aanroep" :class="{ 'is-aan': stap >= 1 }">print(genoeg_spelers(tel_komers(spelers), 8))</pre>
    <div class="ps-onder">
      <div class="ps-fout" :class="{ 'is-aan': stap === 2 }">TypeError: '&gt;=' not supported between instances of 'str' and 'int'</div>
      <div class="ps-kaart" :class="{ 'is-aan': stap >= 3 }">
        <b>Functiekaart, vooraf afgesproken</b>
        tel_komers: erin een lijst spelers, eruit een getal, bijvoorbeeld 2
      </div>
    </div>
  </div>
</template>

<style>
.ps { margin-top: 2px; }
.ps-onder { display: grid; margin-top: 10px; }
.ps-onder > * { grid-area: 1 / 1; }
.ps-rij { display: grid; grid-template-columns: 440px 390px; column-gap: 18px; }
.ps-naam { font-size: 18px; font-weight: 900; color: var(--c-moss); margin-bottom: 4px; }
.ps-code, .ps-aanroep {
  font-family: var(--f-mono);
  font-size: 16px;
  line-height: 1.45;
  background: #EDE5D0;
  border-radius: var(--r-sm);
  padding: 10px 14px;
  margin: 0;
  white-space: pre;
}
.ps-chip {
  display: inline-block;
  margin-top: 8px;
  font-size: 19px;
  font-weight: 700;
  padding: 3px 12px;
  border-radius: var(--r-sm);
  background: var(--c-forest);
  color: var(--c-cream);
  opacity: 0;
  transition: opacity 0.35s ease, background-color 0.35s ease;
}
.ps-chip.is-aan { opacity: 1; }
.ps-chip.is-goed { background: var(--c-moss); }
.ps-aanroep {
  margin-top: 12px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.ps-aanroep.is-aan { opacity: 1; }
.ps-fout {
  align-self: start;
  font-family: var(--f-mono);
  font-size: 17px;
  background: var(--c-forest);
  color: var(--c-cream);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.ps-fout.is-aan { opacity: 1; }
.ps-kaart {
  align-self: start;
  font-size: 20px;
  line-height: 1.3;
  background: var(--c-sage);
  border-left: 8px solid var(--c-sunflower);
  border-radius: var(--r-sm);
  padding: 8px 14px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.ps-kaart b { display: block; font-weight: 900; color: var(--c-forest); }
.ps-kaart.is-aan { opacity: 1; }
</style>
