<script setup lang="ts">
/**
 * DNS als telefoonboek: een tabel met namen en adressen. Elke klik is één opzoeking.
 * De laatste opzoeking mislukt: de naam staat er niet in. Zet `clicks: 3` op de slide.
 * Het beeld hangt alleen af van het kliknummer.
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })

const boek = [
  { naam: 'example.com', adres: '203.0.113.80' },
  { naam: 'www.example.nl', adres: '198.51.100.25' },
  { naam: 'mail.example.nl', adres: '198.51.100.26' },
  { naam: 'school.example.nl', adres: '192.0.2.40' },
]
const vragen = [
  { naam: 'www.example.nl', rij: 1 },
  { naam: 'mail.example.nl', rij: 2 },
  { naam: 'shop.example.nl', rij: -1 },
]

const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(vragen.length, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const vraag = computed(() => (stap.value > 0 ? vragen[stap.value - 1] : null))
const antwoord = computed(() => {
  const v = vraag.value
  if (!v) return ''
  return v.rij >= 0 ? boek[v.rij].adres : 'niet gevonden'
})
</script>

<template>
  <div class="dns">
    <div class="dns-gesprek">
      <div class="dns-regel" :class="{ 'is-aan': vraag }">
        <span class="dns-wie">Sam vraagt</span>
        <span class="dns-tekst">{{ vraag ? vraag.naam + '?' : '' }}</span>
      </div>
      <div class="dns-regel" :class="{ 'is-aan': vraag, 'is-fout': vraag && vraag.rij < 0 }">
        <span class="dns-wie">DNS antwoordt</span>
        <span class="dns-tekst">{{ antwoord }}</span>
      </div>
    </div>
    <table class="dns-boek">
      <thead><tr><th>naam</th><th>adres</th></tr></thead>
      <tbody>
        <tr v-for="(r, i) in boek" :key="i" :class="{ 'is-rij': vraag && vraag.rij === i }">
          <td>{{ r.naam }}</td>
          <td>{{ r.adres }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.dns { display: flex; gap: 48px; align-items: flex-start; margin-top: 12px; }
.dns-gesprek { width: 330px; display: flex; flex-direction: column; gap: 22px; padding-top: 14px; }
.dns-regel:not(.is-aan) .dns-wie, .dns-regel:not(.is-aan) .dns-tekst { color: var(--c-muted); font-weight: 400; }

.dns-wie { display: block; font-size: 20px; font-weight: 700; color: var(--c-moss); }
.dns-tekst { display: block; min-height: 1.3em; font-size: 30px; font-weight: 900; color: var(--c-forest); font-variant-numeric: tabular-nums; }
.dns-regel.is-fout .dns-tekst { color: var(--c-moss); font-style: italic; }
.slidev-layout table.dns-boek { margin-top: 0; font-size: 24px; font-variant-numeric: tabular-nums; }
.dns-boek tr { transition: background-color 0.3s ease; }
.dns-boek tr.is-rij td { background: var(--c-sunflower); font-weight: 700; }
.dns-boek td { padding-left: 12px; padding-right: 28px; }
@container dia (max-width: 700px) {
  .dns { flex-direction: column; gap: 18px; align-items: stretch; }
  .dns-gesprek { width: auto; gap: 14px; padding-top: 0; }
  .slidev-layout table.dns-boek { width: 100%; }
  .dns-boek td { padding-right: 12px; }
}
</style>
