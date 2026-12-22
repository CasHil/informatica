// Remembers which built decks already passed the slide check, so site-check.mjs only opens
// the ones that changed. A deck counts as the same when every file in it is byte for byte
// the same, and so are the rules it was checked with. A deck with a problem is never remembered.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

function filesIn(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile())
    .map((e) => join(e.parentPath, e.name))
    .sort()
}

export function deckHash(dir: string, rules: string): string {
  const h = createHash('sha256').update(rules)
  for (const file of filesIn(dir)) h.update(`\0${relative(dir, file)}\0`).update(readFileSync(file))
  return h.digest('hex')
}

/** `decks`: path -> hash. `todo()` lists the ones to open, `save(failed)` stores the rest. */
export function passedDecks(file: string | null, decks: Map<string, string>): { todo: () => string[], save: (failed: Set<string>) => void } {
  const before: Record<string, string> = file && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
  return {
    todo: () => [...decks.keys()].filter((path) => before[path] !== decks.get(path)),
    save: (failed) => {
      if (file) writeFileSync(file, `${JSON.stringify(Object.fromEntries([...decks].filter(([path]) => !failed.has(path))), null, 1)}\n`)
    },
  }
}
