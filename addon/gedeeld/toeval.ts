export function toevalUit(zaad: number) {
  let a = zaad >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function schud<T>(lijst: T[], toeval: () => number): T[] {
  for (let i = lijst.length - 1; i > 0; i--) {
    const j = Math.floor(toeval() * (i + 1))
    ;[lijst[i], lijst[j]] = [lijst[j], lijst[i]]
  }
  return lijst
}
