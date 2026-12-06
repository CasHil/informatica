// Speelgoedmodel van een aanbevelingsfeed. Alles is een zuivere functie van (doel, interesses, ronde).
export const ONDERWERPEN = [
  { naam: 'Muziek', prikkel: 0 },
  { naam: 'Koken', prikkel: 0 },
  { naam: 'Sport', prikkel: 5 },
  { naam: 'Games', prikkel: 10 },
  { naam: 'Dieren', prikkel: 5 },
  { naam: 'Ophef', prikkel: 25 },
]
export const BASIS = 5       // seconden kijktijd per bericht dat je niet kiest
export const INTERESSE = 15  // extra seconden als het onderwerp je interesse is
export const LEERSNELHEID = 0.3
export const GEVOELIGHEID = 6 // hoe sterk de feed het beste onderwerp voortrekt

export function kijktijd(o, interesses) {
  return BASIS + o.prikkel + (interesses.includes(o.naam) ? INTERESSE : 0)
}
// beloning die de feed probeert te verhogen
export function beloning(o, doel, interesses) {
  if (doel === 'tijd') return kijktijd(o, interesses)
  return interesses.includes(o.naam) ? 30 : 0
}
export function simuleer(doel, interesses, rondes) {
  let schat = ONDERWERPEN.map(() => 15)
  const uit = []
  for (let r = 0; r <= rondes; r++) {
    const gew = schat.map(s => Math.exp(s / GEVOELIGHEID))
    const som = gew.reduce((a, b) => a + b, 0)
    const aandeel = gew.map(g => g / som)
    const tijd = aandeel.reduce((a, p, i) => a + p * kijktijd(ONDERWERPEN[i], interesses), 0)
    const pas = ONDERWERPEN.reduce((a, o, i) => a + (interesses.includes(o.naam) ? aandeel[i] : 0), 0)
    uit.push({ aandeel, tijd, pas })
    schat = schat.map((s, i) => s + LEERSNELHEID * (beloning(ONDERWERPEN[i], doel, interesses) - s))
  }
  return uit
}
