// Playwright's Chromium for the screenshot scripts: the project's playwright-chromium, or the
// machine's own Playwright when that one's browser is missing (as in a cloud container).
// `eigen` is the calling script's require; `machine` loads the globally installed Playwright.
import { createRequire } from 'node:module'

export async function kiesChromium(eigen, machine = createRequire(import.meta.url)) {
  try {
    const { chromium } = eigen('playwright-chromium')
    await (await chromium.launch()).close()
    return chromium
  }
  catch {
    return machine('playwright').chromium
  }
}
