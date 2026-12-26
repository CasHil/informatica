import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MIN_PX, MIN_SCHAAL, kleineWijziging, layoutFouten, onderschriftFouten, telefoonFouten, telefoonStappen } from '../../scripts/vis-test-regels.ts'

const rustig = { pagina: 0, schaal: 1, breed: 960, uit: [], tik: [], klein: null }

test('layoutFouten meldt niets bij een schone indeling', () => {
  assert.deepEqual(layoutFouten({ botsing: [], afgesneden: [] }, 'stap 1'), [])
})

test('layoutFouten noemt botsing en afsnijding apart met de plek', () => {
  assert.deepEqual(
    layoutFouten({ botsing: ['a', 'b'], afgesneden: ['c'] }, 'stap 2'),
    ['tekst over tekst (stap 2): a, b', 'tekst afgesneden (stap 2): c'],
  )
  assert.deepEqual(layoutFouten({ botsing: ['a'], afgesneden: [] }, 'x'), ['tekst over tekst (x): a'])
  assert.deepEqual(layoutFouten({ botsing: [], afgesneden: ['c'] }, 'x'), ['tekst afgesneden (x): c'])
})

test('telefoonFouten meldt niets bij een rustige meting', () => {
  assert.deepEqual(telefoonFouten(rustig), [])
})

test('telefoonFouten laat een pagina van precies 1px opzij toe', () => {
  assert.deepEqual(telefoonFouten({ ...rustig, pagina: 1 }), [])
  assert.deepEqual(telefoonFouten({ ...rustig, pagina: 2 }), ['de pagina schuift 2px opzij'])
})

test('telefoonFouten accepteert precies de minimale schaal', () => {
  assert.deepEqual(telefoonFouten({ ...rustig, schaal: MIN_SCHAAL }), [])
})

test('telefoonFouten legt een te kleine schaal uit met de boosdoeners', () => {
  assert.deepEqual(
    telefoonFouten({ ...rustig, schaal: 0.5, breed: 1200, uit: ['.a', '.b'] }),
    [`dia moet 1200px breed, schaal 0.50 (nodig ${MIN_SCHAAL}, dus hoogstens ~475px). Steekt uit bij 475px: .a, .b`],
  )
})

test('telefoonFouten zet een vraagteken als de boosdoener onbekend is', () => {
  const [fout] = telefoonFouten({ ...rustig, schaal: 0.5 })
  assert.match(fout, /Steekt uit bij 475px: \?$/)
})

test('telefoonFouten meldt kleine tikdoelen', () => {
  assert.deepEqual(telefoonFouten({ ...rustig, tik: ['button.a', 'a.b'] }), ['tikdoel kleiner dan 24×24px: button.a, a.b'])
})

test('telefoonFouten meldt te kleine tekst met de grens', () => {
  assert.deepEqual(
    telefoonFouten({ ...rustig, klein: { px: 9, tekst: 'hoi', cls: 'vk-x' } }),
    [`tekst 9px (minstens ${MIN_PX}px): "hoi" in vk-x`],
  )
})

test('telefoonFouten geeft alle fouten in vaste volgorde', () => {
  const fouten = telefoonFouten({ pagina: 5, schaal: 0.1, breed: 1, uit: [], tik: ['t'], klein: { px: 1, tekst: 'a', cls: 'b' } })
  assert.equal(fouten.length, 4)
  assert.match(fouten[0], /^de pagina/)
  assert.match(fouten[1], /^dia moet/)
  assert.match(fouten[2], /^tikdoel/)
  assert.match(fouten[3], /^tekst 1px/)
})

test('telefoonStappen zonder stappen is alleen stap 0', () => {
  assert.deepEqual(telefoonStappen({}, [3]), [0])
})

test('telefoonStappen neemt begin, gekozen stappen onder het eind en het eind', () => {
  assert.deepEqual(telefoonStappen({ stappen: 5 }, []), [0, 5])
  assert.deepEqual(telefoonStappen({ stappen: 5 }, [4, 2, 5, 9]), [0, 2, 4, 5])
  assert.deepEqual(telefoonStappen({ stappen: 10 }, [7, 3]), [0, 3, 7, 10])
})

test('kleineWijziging telt één op bij een getal', () => {
  assert.equal(kleineWijziging('4'), '5')
  assert.equal(kleineWijziging(' -2 '), '-1')
  assert.equal(kleineWijziging('1.5'), '2.5')
})

test('kleineWijziging haalt het laatste element van een lijst weg', () => {
  assert.equal(kleineWijziging('1,2,3'), '1,2')
  assert.equal(kleineWijziging('a,b'), 'a')
})

test('kleineWijziging laat een enkel woord staan', () => {
  assert.equal(kleineWijziging('woord'), 'woord')
  assert.equal(kleineWijziging('1,x'), '1')
  assert.equal(kleineWijziging('5x'), '5x')
})

test('onderschriftFouten vergelijkt het aantal teksten met stappen plus één', () => {
  assert.deepEqual(onderschriftFouten({ stappen: 2, onderschriften: ['a', 'b', 'c'] }), [])
  assert.deepEqual(onderschriftFouten({ stappen: 2 }), [])
  assert.deepEqual(onderschriftFouten({ onderschriften: ['a'] }), [])
  assert.deepEqual(
    onderschriftFouten({ stappen: 2, onderschriften: ['a'] }),
    ['onderschriften: 1 teksten, maar er zijn 3 stappen (stap 0 telt mee)'],
  )
  assert.deepEqual(
    onderschriftFouten({ onderschriften: ['a', 'b'] }),
    ['onderschriften: 2 teksten, maar er zijn 1 stappen (stap 0 telt mee)'],
  )
})
