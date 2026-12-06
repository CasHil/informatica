<script setup lang="ts">
/**
 * Een pakketje met een buitenkant. Elke klik voegt één regel aan de buitenkant toe:
 * 1 de inhoud, 2 voor wie (Aan), 3 van wie (Van), 4 welk stuk van hoeveel. Het beeld hangt alleen af van het kliknummer.
 * Zet `clicks: 4` op de slide.
 *
 *   <Pakketje />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(Math.max(0, ($clicks.value ?? 0) - props.at + 1), 4))

const regels = [
  { sleutel: 'Inhoud', waarde: 'om zeven uur', uitleg: 'Een stukje van de zin: drie woorden.' },
  { sleutel: 'Aan', waarde: 'Yara', uitleg: 'Voor wie het is. Zonder dit weet geen tussenstation waarheen.' },
  { sleutel: 'Van', waarde: 'Sam', uitleg: 'Van wie het komt. Zo kan Yara antwoorden.' },
  { sleutel: 'Stuk', waarde: '2 van 4', uitleg: 'Welk stuk van de zin. Zo kan Yara de volgorde herstellen.' },
]
const volgorde = [1, 2, 3, 0] // buitenkant bovenaan (Aan, Van, Stuk), inhoud onderaan
</script>

<template>
  <div class="pk">
    <div class="pk-kaart">
      <div v-for="i in volgorde" :key="i" class="pk-regel" :class="{ 'is-open': stap > i, 'is-nu': stap === i + 1, 'is-inhoud': i === 0 }">
        <span class="pk-sleutel">{{ regels[i].sleutel }}</span>
        <span class="pk-waarde">{{ stap > i ? regels[i].waarde : '' }}</span>
      </div>
    </div>
    <p class="pk-uitleg">{{ stap === 0 ? 'Een pakketje is een stukje van een bericht.' : regels[stap - 1].uitleg }}</p>
  </div>
</template>

<style>
.pk { margin-top: 18px; display: flex; gap: 48px; align-items: center; }
.pk-kaart { width: 420px; border: 3px solid var(--c-forest); border-radius: var(--r-sm); background: var(--c-cream); overflow: hidden; }
.pk-regel { display: grid; grid-template-columns: 120px 1fr; padding: 10px 16px; border-bottom: 2px solid var(--c-sage); min-height: 52px; align-items: center; }
.pk-regel:last-child { border-bottom: none; background: var(--c-sage); }
.pk-sleutel { font-size: 20px; font-weight: 900; color: var(--c-moss); }
.pk-waarde { font-size: 26px; font-weight: 700; color: var(--c-forest); opacity: 0; transition: opacity 0.3s ease; }
.pk-regel.is-open .pk-waarde { opacity: 1; }
.pk-regel.is-nu { background: var(--c-sunflower); }
.slidev-layout .pk-uitleg { font-size: 26px; max-width: 340px; margin: 0; }
</style>
