// WCAG AA text contrast, evaluated in the page (page.evaluate(readFileSync(this file))). For every
// visible element with its own text: the text colour (with opacity) against what is really painted
// behind it (HTML backgrounds and SVG shape fills, via elementsFromPoint), at the rendered font size.
// Large text (24px, or 18.66px bold) needs 3:1, other text 4.5:1. Disabled controls are exempt, and so is anything inside [data-bewust-slecht]: a bad design that a
// usability lesson shows on purpose.
// Text over a photo, a canvas or a blended layer (mix-blend-mode) is skipped. Returns the failures. Used by vis-test.mjs and kiek.mjs.
(() => {
  const parse = (c) => { const m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1] }
  const over = (top, bot) => { const a = top[3]; return [top[0] * a + bot[0] * (1 - a), top[1] * a + bot[1] * (1 - a), top[2] * a + bot[2] * (1 - a), 1] }
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]) }
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
  const opac = (el) => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= Number(getComputedStyle(e).opacity); return o }
  const zichtbaar = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false } return true }
  const sel = (el) => { const d = []; for (let e = el; e && e.nodeType === 1 && d.length < 4; e = e.parentElement) d.unshift(e.tagName.toLowerCase() + (e.classList.length ? '.' + [...e.classList].slice(0, 2).join('.') : '')); return d.join(' > ') }
  const comp = (el) => { for (let e = el; e; e = e.parentElement) { const c = e.getAttribute && (e.getAttribute('data-v-comp') || null); if (c) return c } return null }
  const s0 = (el) => { const st = getComputedStyle(el); return st.clip === 'rect(0px, 0px, 0px, 0px)' || st.clipPath === 'inset(50%)' || el.closest('.sr-only, .slidev-icon-btn, .slidev-nav, #slidev-goto-dialog') }
  // elementsFromPoint skips elements with pointer-events: none, but they are still painted: switch it off while measuring.
  const pe = document.createElement('style'); pe.textContent = '* { pointer-events: auto !important }'; document.head.appendChild(pe)
  const uit = []
  const SHAPES = new Set(['rect', 'circle', 'ellipse', 'path', 'polygon'])
  const els = [...document.querySelectorAll('body *')].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0) && !['SCRIPT', 'STYLE', 'TITLE', 'OPTION', 'NOSCRIPT'].includes(el.tagName))
  for (const el of els) {
    if (!zichtbaar(el)) continue
    if (el.closest('[disabled], [aria-disabled="true"], .slidev-nav, nav.slidev-nav')) continue
    if (el.closest('[data-bewust-slecht]')) continue // a bad design shown on purpose (usability lessons)
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || s0(el) || r.bottom < 0 || r.right < 0 || r.top > innerHeight || r.left > innerWidth) continue
    const s = getComputedStyle(el)
    const isSvg = el instanceof SVGElement
    let fg = parse(isSvg ? (s.fill && s.fill.startsWith('rgb') ? s.fill : s.color) : s.color); if (!fg) continue
    const o = opac(el) * (isSvg ? Number(s.fillOpacity || 1) : 1)
    fg = [fg[0], fg[1], fg[2], fg[3] * o]
    if (fg[3] < 0.05) continue
    // what is painted behind the text, from top to bottom
    // the first line box: an inline element that wraps has a bounding box whose middle can fall between its lines
    const r1 = el.getClientRects()[0] ?? r
    const x = Math.min(innerWidth - 1, Math.max(0, r1.left + Math.min(r1.width / 2, 12))), y = Math.min(innerHeight - 1, Math.max(0, r1.top + r1.height / 2))
    const stapel = document.elementsFromPoint(x, y)
    const lagen = []
    let i = stapel.indexOf(el); if (i < 0) i = 0
    let beeld = false
    for (const e of stapel.slice(i)) {
      if (e !== el && el.contains(e)) continue
      const es = getComputedStyle(e)
      if (es.mixBlendMode && es.mixBlendMode !== 'normal') { beeld = true; break } // blended colours can't be computed here: skip
      if (es.backgroundImage && es.backgroundImage !== 'none' && !(e instanceof SVGElement)) { if (!/gradient/.test(es.backgroundImage)) beeld = true }
      let c = null
      if (e instanceof SVGElement) { if (SHAPES.has(e.tagName) && es.fill.startsWith('rgb')) c = parse(es.fill); if (c) c[3] *= Number(es.fillOpacity || 1) * opac(e) }
      else if (e.tagName === 'IMG' || e.tagName === 'CANVAS' || e.tagName === 'VIDEO') { beeld = true; break }
      else {
        // a ::before or ::after with a background (a marker, a highlight) paints just above the element's own background
        for (const ps of ['::after', '::before']) {
          const p = getComputedStyle(e, ps)
          const breed = parseFloat(p.width), hoog = parseFloat(p.height), er = e.getBoundingClientRect()
          if (p.content && p.content !== 'none' && p.display !== 'none' && breed >= er.width * 0.6 / ((er.width / (e.offsetWidth || er.width)) || 1) && hoog >= 8) { const pc = parse(p.backgroundColor); if (pc && pc[3] > 0) { pc[3] *= opac(e) * Number(p.opacity); lagen.push(pc) } }
        }
        if (lagen.length && lagen[lagen.length - 1][3] >= 0.999) break
        c = parse(es.backgroundColor); if (c) c[3] *= opac(e)
      }
      if (c && c[3] > 0) { lagen.push(c); if (c[3] >= 0.999) break }
    }
    if (beeld) continue
    let bg = [255, 255, 255, 1]
    for (const l of lagen.toReversed()) bg = over(l, bg)
    const kleur = over(fg, bg)
    const rr = ratio(kleur, bg)
    let schaal = 1
    if (isSvg && el.getScreenCTM) { const m = el.getScreenCTM(); if (m) schaal = Math.hypot(m.a, m.b) } else if (el.offsetHeight) schaal = r.height / el.offsetHeight
    const px = parseFloat(s.fontSize) * schaal
    const vet = Number(s.fontWeight) >= 700
    const groot = px >= 24 || (vet && px >= 18.66)
    const nodig = groot ? 3 : 4.5
    if (rr + 0.005 < nodig) uit.push({ tekst: el.textContent.trim().slice(0, 60), doel: sel(el), fg: hex(kleur), fgEigen: s.color, opacity: +o.toFixed(2), bg: hex(bg), ratio: +rr.toFixed(2), nodig, px: +px.toFixed(1) })
  }
  pe.remove()
  return uit
})()
