<script setup lang="ts">
/**
 * Licht mengen: rood, groen en blauw licht op een donkere ondergrond. Klik 1: rood.
 * Klik 2: groen erbij (geel waar ze overlappen). Klik 3: blauw erbij (cyaan, magenta en wit).
 * Klik 4: de namen van de mengkleuren. De kleuren zijn de gegevens zelf, geen versiering.
 * Het beeld hangt alleen af van het kliknummer. Zet `clicks: 4` op de slide.
 *
 *   <Menglicht />
 */
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ at?: number }>(), { at: 1 })
const { $clicks } = useSlideContext()
const stap = computed(() => Math.min(4, Math.max(0, ($clicks.value ?? 0) - props.at + 1)))
const namen = [
  { t: 'geel', x: 160, y: 72 },
  { t: 'cyaan', x: 208, y: 168 },
  { t: 'magenta', x: 112, y: 168 },
  { t: 'wit', x: 160, y: 126 },
]
</script>

<template>
  <div class="ml">
    <div class="ml-vlak">
      <i class="ml-lamp is-rood" :class="{ 'is-aan': stap >= 1 }" />
      <i class="ml-lamp is-groen" :class="{ 'is-aan': stap >= 2 }" />
      <i class="ml-lamp is-blauw" :class="{ 'is-aan': stap >= 3 }" />
      <template v-if="stap >= 4">
        <span v-for="n in namen" :key="n.t" class="ml-naam" :style="{ left: n.x + 'px', top: n.y + 'px' }">{{ n.t }}</span>
      </template>
    </div>
    <ul class="ml-lijst">
      <li :class="{ 'is-aan': stap >= 1 }"><b>rood</b> licht</li>
      <li :class="{ 'is-aan': stap >= 2 }"><b>rood + groen</b> = geel</li>
      <li :class="{ 'is-aan': stap >= 3 }"><b>alle drie</b> = wit</li>
      <li :class="{ 'is-aan': stap >= 4 }"><b>geen licht</b> = zwart</li>
    </ul>
  </div>
</template>

<style>
.ml { display: flex; gap: 48px; align-items: flex-start; margin-top: 2px; }
.ml-vlak { position: relative; width: 320px; height: 330px; background: #000; border-radius: var(--r-sm); isolation: isolate; flex: none; }
.ml-lamp { position: absolute; display: block; width: 190px; height: 190px; border-radius: 50%; mix-blend-mode: screen; opacity: 0; transition: opacity 0.3s ease; }
.ml-lamp.is-aan { opacity: 1; }
.ml-lamp.is-rood { background: #f00; left: 30px; top: 14px; }
.ml-lamp.is-groen { background: #0f0; left: 100px; top: 14px; }
.ml-lamp.is-blauw { background: #00f; left: 65px; top: 98px; }
.ml-naam { position: absolute; transform: translate(-50%, -50%); font-size: 16px; font-weight: 900; color: #000; }
.ml-lijst { list-style: none; padding: 0; margin: 14px 0 0; }
.slidev-layout .ml-lijst li { font-size: 30px; margin: 0 0 18px; padding: 0 0 0 12px; color: #5F5D84; border-left: 4px dashed #5F5D84; transition: color 0.3s ease; }
.slidev-layout .ml-lijst li b { color: inherit; }
.slidev-layout .ml-lijst li::before { display: none; content: none; }
.slidev-layout .ml-lijst li.is-aan { color: var(--c-ink); border-left: 4px solid var(--c-forest); }
@container dia (max-width: 700px) {
  .ml { flex-direction: column; gap: 14px; }
  .slidev-layout .ml-lijst li { font-size: 24px; margin-bottom: 10px; }
}
</style>
