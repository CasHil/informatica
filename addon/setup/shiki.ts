/**
 * Code colours for the lesson decks: vitesse-light, with every token colour darkened until it
 * reaches WCAG AA contrast (4.5:1, with a little margin) on the code background #EDE5D0 from
 * ../styles/les.css. Hues stay the same; only lightness goes down. Transparent token colours
 * (vitesse uses a few) become solid first.
 */
import { defineShikiSetup } from '@slidev/types'
import vitesseLight from '@shikijs/themes/vitesse-light'

const ACHTERGROND = '#EDE5D0'
const MINIMUM = 4.6

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const lum = (c: number[]) => {
  const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])
}
const contrast = (a: number[], b: number[]) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const hex = (c: number[]) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

export function leesbaar(kleur: string): string {
  if (!/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(kleur)) return kleur
  let c = rgb(kleur.slice(0, 7))
  const bg = rgb(ACHTERGROND)
  for (let i = 0; i < 60 && contrast(c, bg) < MINIMUM; i++) c = c.map((v) => v * 0.94)
  return hex(c)
}

const thema = structuredClone(vitesseLight) as typeof vitesseLight
thema.name = 'informatica-licht'
for (const t of thema.tokenColors ?? []) if (t.settings?.foreground) t.settings.foreground = leesbaar(t.settings.foreground)
if (thema.colors?.['editor.foreground']) thema.colors['editor.foreground'] = leesbaar(thema.colors['editor.foreground'])

export default defineShikiSetup(() => ({
  themes: { light: thema, dark: 'vitesse-dark' },
}))
