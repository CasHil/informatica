import assert from 'node:assert/strict'
import { test } from 'node:test'
import { kiesChromium } from '../scripts/chromium.mjs'

const browser = (naam, gesloten) => ({ naam, launch: async () => ({ close: async () => { gesloten.push(naam) } }) })

test('kiesChromium: de eigen playwright-chromium als die start, en sluit de proefbrowser', async () => {
  const gesloten = []
  const eigen = browser('eigen', gesloten)
  const gevraagd = []
  const laad = (naam) => { gevraagd.push(naam); return { chromium: naam === 'playwright-chromium' ? eigen : browser('machine', gesloten) } }
  assert.equal(await kiesChromium(laad, laad), eigen)
  assert.deepEqual(gevraagd, ['playwright-chromium'])
  assert.deepEqual(gesloten, ['eigen'])
})

test('kiesChromium: Playwright van de machine als de eigen browser niet start', async () => {
  const machine = browser('machine', [])
  const stuk = { launch: async () => { throw new Error('Executable doesn\'t exist') } }
  const gevraagd = []
  const laad = (naam) => { gevraagd.push(naam); return { chromium: naam === 'playwright' ? machine : stuk } }
  assert.equal(await kiesChromium(laad, laad), machine)
  assert.deepEqual(gevraagd, ['playwright-chromium', 'playwright'])
})

test('kiesChromium: Playwright van de machine als playwright-chromium er niet is', async () => {
  const machine = browser('machine', [])
  const laad = (naam) => { if (naam !== 'playwright') throw new Error('Cannot find module'); return { chromium: machine } }
  assert.equal(await kiesChromium(laad, laad), machine)
})
