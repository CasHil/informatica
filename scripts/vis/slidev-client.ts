// Stand-in for '@slidev/client' on the visualisation pages. The lesson components only use
// `const { $clicks } = useSlideContext()`, so this hands them the explorer's step counter.
import { inject, ref, type Ref } from 'vue'

export const KLIK = Symbol('klik')

export function useSlideContext() {
  const $clicks = inject<Ref<number>>(KLIK, ref(0))
  return { $clicks, $page: ref(1), $renderContext: ref('slide'), $frontmatter: {}, $slidev: { nav: {} } }
}
