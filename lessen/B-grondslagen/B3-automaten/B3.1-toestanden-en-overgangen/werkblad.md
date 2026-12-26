# Werkblad B3.1: Toestanden: wat een machine onthoudt

Naam: ............................................  Klas: ..............

**Dit leer je.** Je beschrijft met een tabel hoe een apparaat reageert op knoppen en munten.

> **Zo lees je een overgangstabel.** Zoek de rij van de toestand waarin de machine nu zit, en de kolom van de invoer. Waar die twee elkaar kruisen, staat de volgende toestand. Doe dat voor elke invoer opnieuw, vanuit de nieuwe toestand. Een **toestand** is wat de machine onthoudt, zoals dicht of open. Verder onthoudt hij niets, ook geen aantal.

## Opdracht 1: volg de kluis

Een kluis gaat open met de code A gevolgd door B. Hij begint in `leeg`. Zo reageert hij:

| Toestand | A | B |
| --- | --- | --- |
| leeg | half | leeg |
| half | half | open |
| open | open | open |

**a.** Invoer: A A B. Deze doen we samen; de tabel is al ingevuld.

| stap | invoer | toestand daarna |
| --- | --- | --- |
| start | | leeg |
| 1 | A | half |
| 2 | A | half |
| 3 | B | open |

**b.** Vul de tabel in voor de invoer B A A.

| stap | invoer | toestand daarna |
| --- | --- | --- |
| start | | leeg |
| 1 | B | |
| 2 | A | |
| 3 | A | |

**c.** Vul de tabel in voor de invoer B A A B A.

| stap | invoer | toestand daarna |
| --- | --- | --- |
| start | | leeg |
| 1 | B | |
| 2 | A | |
| 3 | A | |
| 4 | B | |
| 5 | A | |

**d.** Schrijf de kortste rij invoer op die de kluis opent. ..................

## Opdracht 2: volg de lamp (havo)

De lamp begint uit. Je drukt kort of lang op de knop.

| Toestand | kort | lang |
| --- | --- | --- |
| uit | zacht | uit |
| zacht | fel | uit |
| fel | uit | uit |

**a.** Je drukt vier keer kort. In welke toestand is de lamp dan? ..................

**b.** Je drukt lang, kort, kort, lang. In welke toestand is de lamp dan? ..................

**c.** Kort drukken geeft soms zacht, soms fel en soms uit. Leg uit hoe dat kan, terwijl de invoer hetzelfde is.

..................................................................................

**d.** Je ziet dat de lamp fel brandt. Weet je daardoor hoe vaak er al gedrukt is? Waarom wel of niet?

..................................................................................

## Opdracht 3: maak een tabel voor het rolluik

Een rolluik staat boven, midden of onder. De knop **op** zet het één stand omhoog. De knop **neer** zet het één stand omlaag. Bovenaan blijft het bij **op** staan en onderaan blijft het bij **neer** staan.

**a.** Vul de tabel in.

| Toestand | op | neer |
| --- | --- | --- |
| boven | | |
| midden | | |
| onder | | |

**b.** Het rolluik begint op midden. De invoer is op, op, neer, neer, neer. Waar staat het daarna? ..................

**c.** Hoeveel toestanden heeft het rolluik? ..................

## Opdracht 4: maak een kluis met een langere code (vwo)

Een nieuwe kluis gaat open na de code A, A, B (direct na elkaar, in die volgorde). Daarna blijft hij open. Hij begint in `leeg`. Je hebt vier toestanden nodig: `leeg`, `A`, `AA` en `open`. In `A` is de laatste invoer een A en meer telt niet; in `AA` waren de laatste twee invoeren allebei een A.

**a.** Vul de tabel in.

| Toestand | A | B |
| --- | --- | --- |
| leeg | | |
| A | | |
| AA | | |
| open | | |

**b.** De invoer is A B A A B. In welke toestand is de kluis dan? ..................

**c.** De invoer is A A A B. Gaat de kluis open? ..................

**d.** Waarom heb je geen aparte toestand nodig voor "AAA"?

..................................................................................

**e.** Klaar? De code wordt A, B, A. Welke toestanden heb je nu nodig, en wat onthoudt elke toestand?

..................................................................................

## Opdracht 5: leg uit wat een toestand onthoudt

Het draaihek van de metro heeft twee toestanden: dicht en open. Sam zegt: "Dat kan niet kloppen. Het hek moet toch tellen hoeveel munten erin zijn gegooid?" Schrijf in twee zinnen wat je Sam antwoordt.

..................................................................................

..................................................................................

## Opdracht 6: bedenk er zelf een (extra)

Kies een apparaat thuis of op school met minstens drie toestanden, zoals een verwarming, een deurslot of een spelcomputer.

**a.** Schrijf de toestanden en de invoer op.

**b.** Maak de overgangstabel.

**c.** Controleer je tabel met een rij van vier invoeren.

**d.** Bestaat er een apparaat waarvoor een paar toestanden niet genoeg zijn? Geef een voorbeeld en leg uit.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk in de rij van de toestand waar je nu bent, niet waar je begon.
- **Opdracht 1, hint 2.** Start in `leeg`. Bij B blijft de kluis `leeg`. Ga zo stap voor stap verder.
- **Opdracht 2, hint 1.** Schrijf na elke druk de toestand op. Gebruik die bij de volgende druk.
- **Opdracht 2, hint 2.** Bij c: kijk in de tabel in de kolom `kort`. Wat staat er in elke rij?
- **Opdracht 3, hint 1.** Stel je het rolluik voor. Waar is het na **op**, als het nu midden staat?
- **Opdracht 3, hint 2.** In de rij `midden` komt onder **op** de stand `boven`. Vul zo de andere vakjes in.
- **Opdracht 4, hint 1.** Wat moet de kluis onthouden? Alleen hoeveel van de code al goed is.
- **Opdracht 4, hint 2.** In `leeg` brengt A je naar `A`. Wat gebeurt er in `leeg` bij B?
- **Opdracht 5, hint 1.** Wat moet het hek weten om te beslissen wat een duw doet?
- **Opdracht 6, hint 1.** Kies een apparaat met knoppen. Welke standen kan het hebben?
