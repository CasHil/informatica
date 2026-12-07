// De kantine (ontdekken en voordoen). Gemaakt met een Python-programma dat de SQL echt heeft uitgevoerd (sqlite3); niet met de hand aanpassen.
export const kantine = [
  { naam: 'leerlingen', kolommen: ['leerling_id', 'naam', 'klas'], sleutel: 'leerling_id' },
  { naam: 'bestellingen', kolommen: ['bestelling_id', 'leerling_id', 'datum'], sleutel: 'bestelling_id' },
  { naam: 'broodjes', kolommen: ['broodje_id', 'broodje', 'prijs'], sleutel: 'broodje_id' },
]
export const kantineVerbanden = [{ tussen: 0, links: '1', rechts: 'N' }]
export const kantineVragen = [
  { tekst: 'Hoeveel bestellingen deed elke leerling?', pad: [0, 1] },
  { tekst: 'Hoe vaak is broodje kaas besteld?', pad: [1, 2] },
  { tekst: 'Welke leerlingen bestelden hummus?', pad: [0, 1, 2] },
]
export const kantineHerstel = { tussen: 1, links: 'N', rechts: '1', tabel: 1, kolom: 'broodje_id' }
export const kantineUit = {
  kolommen: ['naam', 'broodje'],
  rijen: [['Sam', 'kaas'], ['Noor', 'hummus'], ['Sam', 'ham'], ['Daan', 'kaas'], ['Noor', 'hummus']],
}
