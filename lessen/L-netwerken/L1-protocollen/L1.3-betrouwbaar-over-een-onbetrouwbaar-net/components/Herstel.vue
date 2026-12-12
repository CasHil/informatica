<script setup lang="ts">
/**
 * Een zender stuurt het woord KANAAL in zes genummerde stukken over een kanaal dat dingen kwijtraakt.
 * Elke kolom is één stuk: bovenaan de zender (met zijn status), dan de weg heen, de weg terug (de
 * bevestiging) en onderaan de ontvanger. Elke klik is één stap van het verhaal. Het beeld hangt alleen
 * af van het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal stappen min één.
 *
 *   scenario "een": alleen stuk 2 raakt zoek (5 klikken)
 *   scenario "twee": stuk 2 raakt zoek en de bevestiging van stuk 5 raakt zoek (7 klikken)
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

type Status = 'nog' | 'wacht' | 'ok' | 'opnieuw'
type Kant = '' | 'aan' | 'kwijt'
type Stap = { z: Status[]; heen: Kant[]; terug: Kant[]; o: boolean[]; verstuurd: number; tekst: string }

const props = withDefaults(defineProps<{ scenario?: 'een' | 'twee'; at?: number }>(), { scenario: 'een', at: 1 })
const { $clicks } = useSlideContext()

const woord = ['K', 'A', 'N', 'A', 'A', 'L']
const leeg: Kant[] = ['', '', '', '', '', '']
const nul = (s: Status) => Array(6).fill(s) as Status[]
const geen = Array(6).fill(false) as boolean[]
const alle = Array(6).fill(true) as boolean[]
const mis2 = [true, false, true, true, true, true]

const verhalen: Record<string, Stap[]> = {
  een: [
    { z: nul('nog'), heen: leeg, terug: leeg, o: geen, verstuurd: 0, tekst: 'De zender heeft zes stukken. De ontvanger heeft er nog geen.' },
    { z: nul('wacht'), heen: leeg, terug: leeg, o: geen, verstuurd: 6, tekst: 'De zender stuurt alle zes. Hij wacht op een bevestiging per stuk.' },
    { z: nul('wacht'), heen: ['aan', 'kwijt', 'aan', 'aan', 'aan', 'aan'], terug: leeg, o: mis2, verstuurd: 6, tekst: 'Stuk 2 raakt onderweg zoek. De ontvanger heeft vijf stukken.' },
    { z: ['ok', 'wacht', 'ok', 'ok', 'ok', 'ok'], heen: ['aan', 'kwijt', 'aan', 'aan', 'aan', 'aan'], terug: ['aan', '', 'aan', 'aan', 'aan', 'aan'], o: mis2, verstuurd: 6, tekst: 'De ontvanger bevestigt de vijf stukken die hij heeft.' },
    { z: ['ok', 'opnieuw', 'ok', 'ok', 'ok', 'ok'], heen: ['aan', 'kwijt', 'aan', 'aan', 'aan', 'aan'], terug: ['aan', '', 'aan', 'aan', 'aan', 'aan'], o: mis2, verstuurd: 7, tekst: 'Voor stuk 2 komt niets. Na de time-out stuurt de zender stuk 2 opnieuw.' },
    { z: nul('ok'), heen: ['aan', 'aan', 'aan', 'aan', 'aan', 'aan'], terug: ['aan', 'aan', 'aan', 'aan', 'aan', 'aan'], o: alle, verstuurd: 7, tekst: 'Stuk 2 komt aan en wordt bevestigd. Het woord is compleet.' },
  ],
  twee: [
    { z: nul('nog'), heen: leeg, terug: leeg, o: geen, verstuurd: 0, tekst: 'Zes stukken. Nu kan ook een bevestiging zoekraken.' },
    { z: nul('wacht'), heen: leeg, terug: leeg, o: geen, verstuurd: 6, tekst: 'De zender stuurt alle zes en wacht.' },
    { z: nul('wacht'), heen: ['aan', 'kwijt', 'aan', 'aan', 'aan', 'aan'], terug: leeg, o: mis2, verstuurd: 6, tekst: 'Stuk 2 raakt zoek.' },
    { z: nul('wacht'), heen: ['aan', 'kwijt', 'aan', 'aan', 'aan', 'aan'], terug: ['aan', '', 'aan', 'aan', 'kwijt', 'aan'], o: mis2, verstuurd: 6, tekst: 'De ontvanger bevestigt vijf stukken. De bevestiging van stuk 5 raakt zoek.' },
    { z: ['ok', 'wacht', 'ok', 'ok', 'wacht', 'ok'], heen: ['aan', 'kwijt', 'aan', 'aan', 'aan', 'aan'], terug: ['aan', '', 'aan', 'aan', 'kwijt', 'aan'], o: mis2, verstuurd: 6, tekst: 'De zender mist twee bevestigingen, bij stuk 2 en bij stuk 5. Hij weet niet wat er misging.' },
    { z: ['ok', 'opnieuw', 'ok', 'ok', 'opnieuw', 'ok'], heen: ['aan', 'kwijt', 'aan', 'aan', 'aan', 'aan'], terug: ['aan', '', 'aan', 'aan', 'kwijt', 'aan'], o: mis2, verstuurd: 8, tekst: 'Time-out: de zender stuurt stuk 2 en stuk 5 opnieuw.' },
    { z: ['ok', 'opnieuw', 'ok', 'ok', 'opnieuw', 'ok'], heen: ['aan', 'aan', 'aan', 'aan', 'aan', 'aan'], terug: ['aan', '', 'aan', 'aan', '', 'aan'], o: alle, verstuurd: 8, tekst: 'Stuk 2 is nieuw. Stuk 5 had hij al: weggooien, maar wel weer bevestigen.' },
    { z: nul('ok'), heen: ['aan', 'aan', 'aan', 'aan', 'aan', 'aan'], terug: ['aan', 'aan', 'aan', 'aan', 'aan', 'aan'], o: alle, verstuurd: 8, tekst: 'Beide bevestigingen komen aan. Alles is bevestigd.' },
  ],
}

const stappen = computed(() => verhalen[props.scenario])
const s = computed(() => stappen.value[Math.min(stappen.value.length - 1, Math.max(0, ($clicks.value ?? 0) - props.at + 1))])
const tekstStatus: Record<Status, string> = { nog: '', wacht: 'wacht', ok: 'bevestigd', opnieuw: 'opnieuw' }
</script>

<template>
  <div class="hs">
    <div class="hs-rij">
      <span class="hs-kop">Zender</span>
      <span v-for="(l, i) in woord" :key="i" class="hs-doos" :class="`is-${s.z[i]}`">
        <b>{{ i + 1 }} {{ l }}</b><small>{{ tekstStatus[s.z[i]] }}</small>
      </span>
    </div>
    <div class="hs-rij">
      <span class="hs-kop">Stuk heen</span>
      <span v-for="(k, i) in s.heen" :key="i" class="hs-pijl" :class="`is-${k || 'leeg'}`">{{ k }}</span>
    </div>
    <div class="hs-rij">
      <span class="hs-kop">Bevestiging</span>
      <span v-for="(k, i) in s.terug" :key="i" class="hs-pijl" :class="`is-${k || 'leeg'}`">{{ k }}</span>
    </div>
    <div class="hs-rij">
      <span class="hs-kop">Ontvanger</span>
      <span v-for="(l, i) in woord" :key="i" class="hs-doos hs-o" :class="{ 'is-vol': s.o[i] }">
        <b>{{ s.o[i] ? l : '?' }}</b>
      </span>
    </div>
    <p class="hs-tekst">{{ s.tekst }}</p>
    <p class="hs-teller">Stukken verstuurd: <b>{{ s.verstuurd }}</b></p>
  </div>
</template>

<style>
.hs { margin-top: 8px; }
.hs-rij { display: grid; grid-template-columns: 160px repeat(6, 1fr); gap: 8px; align-items: center; margin-bottom: 8px; }
.hs-kop { font-size: 20px; font-weight: 900; color: var(--c-moss); }
.hs-doos {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 62px;
  border-radius: var(--r-sm);
  background: var(--c-sage);
  box-shadow: inset 0 0 0 3px transparent;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
.hs-doos b { font-family: var(--f-mono); font-size: 24px; }
.hs-doos small { font-size: 15px; font-weight: 700; min-height: 18px; color: var(--c-forest); }
.hs-doos.is-nog { background: none; box-shadow: inset 0 0 0 3px var(--c-sage); }
.hs-doos.is-wacht { background: var(--c-sunflower); }
.hs-doos.is-ok { background: var(--c-sage); box-shadow: inset 0 0 0 3px var(--c-forest); }
.hs-doos.is-opnieuw { background: var(--c-sunflower); box-shadow: inset 0 0 0 3px var(--c-ink); }
.hs-o { height: 50px; background: none; box-shadow: inset 0 0 0 3px var(--c-sage); }
.hs-o b { color: var(--c-moss); }
.hs-o.is-vol { background: var(--c-sage); box-shadow: inset 0 0 0 3px var(--c-forest); }
.hs-o.is-vol b { color: var(--c-ink); }
.hs-pijl { text-align: center; font-size: 18px; font-weight: 700; height: 30px; line-height: 30px; border-radius: var(--r-sm); }
.hs-pijl.is-aan { color: var(--c-forest); }
.hs-pijl.is-kwijt { background: var(--c-ink); color: var(--c-cream); }
.slidev-layout .hs-tekst { margin: 10px 0 0; font-size: 24px; font-weight: 700; min-height: 36px; }
.slidev-layout .hs-teller { margin: 4px 0 0; font-size: 20px; color: var(--c-moss); }
@container dia (max-width: 700px) {
  .hs-rij { grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .hs-kop { grid-column: 1 / -1; }
  .hs-doos small { font-size: 16px; }
}
</style>
