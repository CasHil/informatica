// Gegevens van de schoolbieb voor H1.4. Alles is verzonnen.
export const lijst = {
  naam: 'uitleenlijst',
  kolommen: ['nr', 'lid', 'klas', 'mentor', 'boek', 'schrijver', 'datum'],
  rijen: [
    [1, 'Sam', '4H', 'Jansen', 'De Gouden Kaart', 'Mila Vos', '2026-09-07'],
    [2, 'Sam', '4H', 'Jansen', 'Nachtvlucht', 'Joris Kok', '2026-09-21'],
    [3, 'Noor', '4V', 'De Wit', 'De Gouden Kaart', 'Mila Vos', '2026-09-08'],
    [4, 'Noor', '4V', 'De Wit', 'De Stille Stad', 'Tim Ouwens', '2026-10-05'],
    [5, 'Daan', '4H', 'Jansen', 'Zeven Dagen Zee', 'Lena Maas', '2026-09-14'],
    [6, 'Yara', '4V', 'De Wit', 'Nachtvlucht', 'Joris Kok', '2026-09-15'],
    [7, 'Yara', '4V', 'De Wit', 'De Gouden Kaart', 'Mila Vos', '2026-10-12'],
    [8, 'Ravi', '4H', 'Jansen', 'Zeven Dagen Zee', 'Lena Maas', '2026-09-28'],
    [9, 'Daan', '4H', 'Jansen', 'Nachtvlucht', 'Joris Kok', '2026-10-19'],
    [10, 'Sam', '4H', 'Jansen', 'De Laatste Trein', 'Pim Aarts', '2026-11-02'],
  ],
}

// De rijen van klas 4H (rijnummers vanaf 0), om hun mentor te markeren.
export const rijen4H = [0, 1, 4, 7, 8, 9]

// De uitkomst met namen (klik 2) en met nummers en sleutels (klik 3).
export const metNamen = [
  { naam: 'uitleningen', kolommen: ['nr', 'lid', 'boek', 'datum'], kleur: 3, plek: 0,
    rijen: [
      [1, 'Sam', 'De Gouden Kaart', '2026-09-07'],
      [2, 'Sam', 'Nachtvlucht', '2026-09-21'],
      [3, 'Noor', 'De Gouden Kaart', '2026-09-08'],
      [4, 'Noor', 'De Stille Stad', '2026-10-05'],
      [5, 'Daan', 'Zeven Dagen Zee', '2026-09-14'],
      [6, 'Yara', 'Nachtvlucht', '2026-09-15'],
      [7, 'Yara', 'De Gouden Kaart', '2026-10-12'],
      [8, 'Ravi', 'Zeven Dagen Zee', '2026-09-28'],
      [9, 'Daan', 'Nachtvlucht', '2026-10-19'],
      [10, 'Sam', 'De Laatste Trein', '2026-11-02'],
    ] },
  { naam: 'leden', kolommen: ['lid', 'klas'], kleur: 0, plek: 1,
    rijen: [['Sam', '4H'], ['Noor', '4V'], ['Daan', '4H'], ['Yara', '4V'], ['Ravi', '4H']] },
  { naam: 'klassen', kolommen: ['klas', 'mentor'], kleur: 1, plek: 1,
    rijen: [['4H', 'Jansen'], ['4V', 'De Wit']] },
  { naam: 'boeken', kolommen: ['boek', 'schrijver'], kleur: 2, plek: 2,
    rijen: [
      ['De Gouden Kaart', 'Mila Vos'], ['Nachtvlucht', 'Joris Kok'], ['De Stille Stad', 'Tim Ouwens'],
      ['Zeven Dagen Zee', 'Lena Maas'], ['De Laatste Trein', 'Pim Aarts'],
    ] },
]

export const metNummers = [
  { naam: 'uitleningen', kolommen: ['uitleen_id', 'lid_id', 'boek_id', 'datum'], kleur: 3, plek: 0,
    sleutel: 'uitleen_id', verw: { lid_id: 0, boek_id: 2 },
    rijen: [
      [1, 1, 1, '2026-09-07'], [2, 1, 2, '2026-09-21'], [3, 2, 1, '2026-09-08'], [4, 2, 3, '2026-10-05'],
      [5, 3, 4, '2026-09-14'], [6, 4, 2, '2026-09-15'], [7, 4, 1, '2026-10-12'], [8, 5, 4, '2026-09-28'],
      [9, 3, 2, '2026-10-19'], [10, 1, 5, '2026-11-02'],
    ] },
  { naam: 'leden', kolommen: ['lid_id', 'naam', 'klas'], kleur: 0, plek: 1,
    sleutel: 'lid_id', verw: { klas: 1 },
    rijen: [[1, 'Sam', '4H'], [2, 'Noor', '4V'], [3, 'Daan', '4H'], [4, 'Yara', '4V'], [5, 'Ravi', '4H']] },
  { naam: 'klassen', kolommen: ['klas', 'mentor'], kleur: 1, plek: 1,
    sleutel: 'klas',
    rijen: [['4H', 'Jansen'], ['4V', 'De Wit']] },
  { naam: 'boeken', kolommen: ['boek_id', 'titel', 'schrijver'], kleur: 2, plek: 2,
    sleutel: 'boek_id',
    rijen: [
      [1, 'De Gouden Kaart', 'Mila Vos'], [2, 'Nachtvlucht', 'Joris Kok'], [3, 'De Stille Stad', 'Tim Ouwens'],
      [4, 'Zeven Dagen Zee', 'Lena Maas'], [5, 'De Laatste Trein', 'Pim Aarts'],
    ] },
]

export const pizza = {
  naam: 'bestellingen',
  kolommen: ['bestel_id', 'klant', 'adres', 'pizza', 'prijs'],
  rijen: [
    [1, 'Noor', 'Kerkstraat 4', 'Margherita', 9],
    [2, 'Sam', 'Laan 12', 'Salami', 11],
    [3, 'Noor', 'Kerkstraat 4', 'Salami', 11],
    [4, 'Yara', 'Dorpsweg 7', 'Margherita', 9],
    [5, 'Sam', 'Laan 12', 'Margherita', 9],
    [6, 'Noor', 'Kerkstraat 4', 'Hawaii', 12],
  ],
}
export const pizzaTabellen = [
  { naam: 'bestellingen', kolommen: ['bestel_id', 'klant', 'pizza'], kleur: 3, plek: 0,
    rijen: [[1, 'Noor', 'Margherita'], [2, 'Sam', 'Salami'], [3, 'Noor', 'Salami'], [4, 'Yara', 'Margherita'], [5, 'Sam', 'Margherita'], [6, 'Noor', 'Hawaii']] },
  { naam: 'klanten', kolommen: ['klant', 'adres'], kleur: 0, plek: 1,
    rijen: [['Noor', 'Kerkstraat 4'], ['Sam', 'Laan 12'], ['Yara', 'Dorpsweg 7']] },
  { naam: 'pizzas', kolommen: ['pizza', 'prijs'], kleur: 2, plek: 2,
    rijen: [['Margherita', 9], ['Salami', 11], ['Hawaii', 12]] },
]

export const sportclub = {
  naam: 'inschrijvingen',
  kolommen: ['nr', 'sporter', 'sport', 'trainer'],
  rijen: [
    [1, 'Sam', 'voetbal', 'Bos'],
    [2, 'Noor', 'judo', 'Smid'],
    [3, 'Daan', 'voetbal', 'Bos'],
    [4, 'Yara', 'hockey', 'Vos'],
    [5, 'Sam', 'judo', 'Smid'],
  ],
}
export const sportTabellen = [
  { naam: 'inschrijvingen', kolommen: ['nr', 'sporter', 'sport'], kleur: 3, plek: 0,
    rijen: [[1, 'Sam', 'voetbal'], [2, 'Noor', 'judo'], [3, 'Daan', 'voetbal'], [4, 'Yara', 'hockey'], [5, 'Sam', 'judo']] },
  { naam: 'sporten', kolommen: ['sport', 'trainer'], kleur: 1, plek: 1,
    rijen: [['voetbal', 'Bos'], ['judo', 'Smid'], ['hockey', 'Vos']] },
]
