import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Niveau } from './keuze.ts'
import { bankFouten, leesVragen, overlapFouten, toetsFouten, type BankVraag, type Oefentoets } from './vragen.ts'

export interface Domein { letter: string, naam: string, slug: string, units: Record<string, string> }
export interface Toetsdomein extends Domein { bank: BankVraag[], toetsen: Oefentoets[] }

export const FIGUUR = /^!\[([^\]]*)\]\(figuren\/([\w-]+\.svg)\)$/gm

export function leesToetsen(map: string, domeinen: readonly Domein[], niveausVanLes: ReadonlyMap<string, readonly Niveau[]>): Toetsdomein[] {
  if (!existsSync(map)) return []
  const toetsen = JSON.parse(readFileSync(join(map, 'oefentoetsen.json'), 'utf8')) as Oefentoets[]
  const gelezen = domeinen.filter((d) => existsSync(join(map, `${d.letter}.md`))).map((d) => ({
    ...d,
    bank: leesVragen(readFileSync(join(map, `${d.letter}.md`), 'utf8')),
    toetsen: toetsen.filter((t) => t.domein === d.letter),
  }))
  const fouten = [
    ...gelezen.flatMap((d) => [...bankFouten(d.bank, niveausVanLes), ...d.toetsen.flatMap((t) => toetsFouten(t, d.bank))]),
    ...overlapFouten(toetsen),
    ...gelezen.flatMap((d) => d.bank.flatMap((v) => [...`${v.vraag}\n${v.antwoord}`.matchAll(FIGUUR)]
      .filter((m) => !existsSync(join(map, 'figuren', m[2] ?? ''))).map((m) => `${v.id}: figuur ${m[2]} bestaat niet`))),
  ]
  if (fouten.length) throw new Error(`De toetsen kloppen niet:\n  ${fouten.join('\n  ')}`)
  return gelezen
}
