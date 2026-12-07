<script setup lang="ts">
/**
 * Een groep knopen waarvan er één voor één uitvallen. Boven: hoeveel er nog werken en hoeveel ja's
 * een meerderheid van ALLE knopen is. Zodra er te weinig werken, kan de groep niets meer besluiten.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks:` op de slide gelijk aan het aantal
 * knopen dat uitvalt: voor 5 knopen zijn dat er 3.
 *
 *   <Uitval :n="5" />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ n?: number }>(), { n: 5 })
const nodig = computed(() => Math.floor(props.n / 2) + 1)
const maxUit = computed(() => props.n - nodig.value)

const { $clicks } = useSlideContext()
const uit = computed(() => Math.min(Math.max(0, $clicks.value ?? 0), maxUit.value + 1))
const levend = computed(() => props.n - uit.value)
const kan = computed(() => levend.value >= nodig.value)
const zeg = computed(() => {
  if (uit.value === 0) return `Alle ${props.n} knopen werken. Een meerderheid is ${nodig.value}.`
  if (kan.value && levend.value === nodig.value) return `Nog ${levend.value} knopen. Precies genoeg: één knoop minder en het lukt niet meer.`
  if (kan.value) return `${uit.value} knoop uitgevallen. Er werken er ${levend.value}, genoeg voor ${nodig.value} ja's. Het besluit kan nog.`
  return `${uit.value} knopen uit. Er werken er ${levend.value}, minder dan ${nodig.value}. Niemand kan een besluit nemen: de kaart blijft vrij.`
})
</script>

<template>
  <div class="uv">
    <div class="uv-rij">
      <div v-for="i in n" :key="i" class="uv-knoop" :class="{ 'is-uit': i > n - uit }">
        <span>Knoop {{ i }}</span>
        <span class="uv-staat">{{ i > n - uit ? 'uit' : 'werkt' }}</span>
      </div>
    </div>
    <div class="uv-tel">
      <span>Werken: <strong>{{ levend }}</strong></span>
      <span>Nodig: <strong>{{ nodig }}</strong></span>
      <span class="uv-uitslag" :class="{ 'is-fout': !kan }">{{ kan ? 'kan besluiten' : 'kan niet besluiten' }}</span>
    </div>
    <p class="uv-zeg">{{ zeg }}</p>
  </div>
</template>

<style>
.uv { margin-top: 12px; width: 100%; }
.uv-rij { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
.uv-knoop { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 12px 4px; border-radius: var(--r-sm); background: var(--c-forest); color: var(--c-cream); font-size: 22px; font-weight: 900; transition: background-color 0.3s ease, opacity 0.3s ease; }
.uv-knoop.is-uit { background: transparent; color: var(--c-moss); box-shadow: inset 0 0 0 2px var(--c-sage); }
.uv-staat { font-size: 18px; font-weight: 700; }
.uv-tel { display: flex; gap: 32px; align-items: center; margin-top: 16px; font-size: 26px; color: var(--c-forest); }
.uv-uitslag { font-weight: 900; background: var(--c-sage); padding: 2px 14px; border-radius: var(--r-sm); }
.uv-uitslag.is-fout { background: var(--c-sunflower); color: var(--c-ink); }
.uv-zeg { font-size: 24px; font-weight: 700; color: var(--c-forest); margin: 14px 0 0; min-height: 70px; line-height: 1.25; }
</style>
