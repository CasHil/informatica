import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { deckHash, passedDecks } from '../passed-decks.ts'

function deck(files: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), 'deck-'))
  mkdirSync(join(dir, 'assets'))
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text)
  return dir
}

test('deckHash: the same files and rules give the same hash, wherever the deck is', () => {
  const files = { 'index.html': 'a', 'assets/deck.js': 'b' }
  assert.equal(deckHash(deck(files), 'r'), deckHash(deck(files), 'r'))
})

test('deckHash: a changed file, a renamed file or changed rules give another hash', () => {
  const was = deckHash(deck({ 'index.html': 'a', 'assets/deck.js': 'b' }), 'r')
  assert.notEqual(deckHash(deck({ 'index.html': 'a', 'assets/deck.js': 'c' }), 'r'), was)
  assert.notEqual(deckHash(deck({ 'index.html': 'a', 'assets/dekc.js': 'b' }), 'r'), was)
  assert.notEqual(deckHash(deck({ 'index.html': 'a', 'assets/deck.js': 'b' }), 'other'), was)
})

test('passedDecks: only new, changed and earlier failed decks are opened again', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'passed-')), 'passed.json')
  const first = passedDecks(file, new Map([['/dia/A1/', '1'], ['/dia/A2/', '2'], ['/dia/A3/', '3']]))
  assert.deepEqual(first.todo(), ['/dia/A1/', '/dia/A2/', '/dia/A3/'])
  first.save(new Set(['/dia/A3/']))
  const second = passedDecks(file, new Map([['/dia/A1/', '1'], ['/dia/A2/', '2b'], ['/dia/A3/', '3'], ['/dia/A4/', '4']]))
  assert.deepEqual(second.todo(), ['/dia/A2/', '/dia/A3/', '/dia/A4/'])
})

test('passedDecks: without a file every deck is opened and nothing is written', () => {
  const all = passedDecks(null, new Map([['/dia/A1/', '1']]))
  assert.deepEqual(all.todo(), ['/dia/A1/'])
  all.save(new Set())
})
