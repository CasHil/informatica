// The site header in a real browser: on a phone (390px) the navigation sits behind a Menu
// button that opens a panel under the header; on a desktop the links stay in a row; at
// 320px nothing scrolls sideways; without JavaScript the links stay visible.
// The page is the header from scripts/kop.mjs with scripts/site.css. Set MENU_URL to run the
// same checks against a built page instead (for example the main branch's site).
// Chromium: CHROMIUM_PATH, or Playwright's own.
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'

const css = readFileSync(new URL('../../scripts/site.css', import.meta.url), 'utf8')
const routes = ['/', '/visualisaties/', '/lesmodel/', 'https://cashil.dev/?lang=nl']
// The phone menu holds only the site's own parts; Portfolio is a journey of its own, in the footer.
const pages = routes.slice(0, 3)
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
after(() => browser.close())

async function open(width, { javaScriptEnabled = true } = {}) {
  const page = await browser.newPage({ viewport: { width, height: 800 }, javaScriptEnabled })
  if (process.env.MENU_URL) await page.goto(process.env.MENU_URL)
  else {
    const { KOP } = await import('../../scripts/kop.mjs')
    await page.setContent(`<!doctype html><html lang="nl"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>${css}</style></head><body>${KOP}<main><h1>Binair zoeken</h1></main></body></html>`)
  }
  return page
}

const nav = (page) => page.locator('header nav[aria-label="Site"]')
const button = (page) => page.getByRole('button', { name: /^(Menu|Sluiten)$/ })
const visibleLinks = (page) => nav(page).locator('a').evaluateAll((links) => links.filter((a) => a.getBoundingClientRect().height > 0).map((a) => a.getAttribute('href')))

test('phone: the links are hidden behind a visible Menu button', async () => {
  const page = await open(390)
  await assert.doesNotReject(button(page).waitFor({ state: 'visible', timeout: 2000 }), 'no visible Menu button on a 390px phone')
  assert.deepEqual(await visibleLinks(page), [])
  const box = await button(page).boundingBox()
  assert.ok(box.width >= 48 && box.height >= 48, `the Menu button is ${box.width}x${box.height}px, at least 48x48 expected`)
  assert.equal(await button(page).getAttribute('aria-expanded'), 'false')
  assert.equal(await button(page).getAttribute('aria-controls'), await nav(page).getAttribute('id'))
  await page.close()
})

test('phone: the button opens the site\'s own parts, without Portfolio, in rows of at least 48px, under the header', async () => {
  const page = await open(390)
  await button(page).click()
  assert.equal(await button(page).getAttribute('aria-expanded'), 'true')
  assert.equal((await button(page).textContent()).trim(), 'Sluiten')
  assert.deepEqual(await visibleLinks(page), pages)
  const rows = await nav(page).locator('a').evaluateAll((links) => links.filter((a) => a.getBoundingClientRect().height > 0).map((a) => [a.textContent, a.getBoundingClientRect().height, parseFloat(getComputedStyle(a).fontSize)]))
  for (const [name, height, size] of rows) {
    assert.ok(height >= 48, `"${name}" is ${height}px high, at least 48 expected`)
    assert.ok(size >= 18, `"${name}" is ${size}px text, at least 18 expected`)
  }
  const [header, buttonBox, main] = await Promise.all([page.locator('header').boundingBox(), button(page).boundingBox(), page.locator('main').boundingBox()])
  assert.ok(main.y >= header.y + header.height, 'the panel pushes the page down instead of covering it')
  const firstLink = await nav(page).locator('a').first().boundingBox()
  assert.ok(firstLink.y >= buttonBox.y + buttonBox.height, 'the panel opens under the button')
  await page.close()
})

test('phone: Tab goes from the button into the links; Escape closes and focuses the button', async () => {
  const page = await open(390)
  await button(page).click()
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '/')
  await page.keyboard.press('Escape')
  assert.equal(await button(page).getAttribute('aria-expanded'), 'false')
  assert.equal((await button(page).textContent()).trim(), 'Menu')
  assert.deepEqual(await visibleLinks(page), [])
  assert.equal(await page.evaluate(() => document.activeElement.classList.contains('menu-knop')), true)
  await page.close()
})

test('phone: following a link closes the menu', async () => {
  const page = await open(390)
  await button(page).click()
  await nav(page).locator('a[href="/lesmodel/"]').evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()))
  await nav(page).locator('a[href="/lesmodel/"]').click()
  assert.equal(await button(page).getAttribute('aria-expanded'), 'false')
  await page.close()
})

test('phone without JavaScript: the links stay visible and there is no dead button', async () => {
  const page = await open(390, { javaScriptEnabled: false })
  assert.deepEqual(await visibleLinks(page), pages)
  assert.equal(await page.locator('.menu-knop').isVisible(), false)
  await page.close()
})

test('320px: no sideways scroll, closed or open', async () => {
  const page = await open(320)
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  assert.ok(await overflow() <= 0, 'closed menu scrolls sideways')
  const top = (await button(page).boundingBox()).y
  assert.ok(top < 40, `the Menu button wrapped onto its own line (top ${top}px)`)
  await button(page).click()
  assert.ok(await overflow() <= 0, 'open menu scrolls sideways')
  await page.close()
})

test('desktop: no Menu button, the links are in the header row', async () => {
  const page = await open(1024)
  assert.equal(await page.locator('.menu-knop').isVisible(), false)
  assert.deepEqual(await visibleLinks(page), routes)
  await page.close()
})
