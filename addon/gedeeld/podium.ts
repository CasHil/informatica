import { computed, inject, ref, type Ref } from 'vue'

export function useBreedte() {
  return inject<Ref<number>>(Symbol.for('vis-breedte'), ref(960))
}

export function usePodium(volleBreedte = 848, minstens = 0) {
  const breedte = useBreedte()
  const smal = computed(() => breedte.value < 700)
  const W = computed(() => (smal.value ? Math.max(minstens, breedte.value - 40) : volleBreedte))
  return { breedte, smal, W }
}
