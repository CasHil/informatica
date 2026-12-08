# Antwoorden C4.7: Compressie

## Opdracht 1

**a.** (T1) 8 4 12 (8 + 4 + 12 = 24)

**b.** (T1) 0 4 4 4 4 4 4. De rij begint met zwart, dus het eerste getal is 0 (0 + 6 maal 4 = 24).

**c.** (T1) 6 10 6 2 (6 + 10 + 6 + 2 = 24)

**d.** (T1)

1. `###.........###.........` (het eerste getal is 0, dus de rij begint met zwart)
2. `....######....##........`

Veelgemaakte fout: de kleur van het eerste getal vergeten. Controleer altijd of de som 24 is.

## Opdracht 2

**a.** (T1)

| rij | stukken | aantal getallen |
| --- | --- | --- |
| 1 | 12 | 1 |
| 2 | 12 | 1 |
| 3 | 5 2 5 | 3 |
| 4 | 4 4 4 | 3 |
| 5 | 5 2 5 | 3 |
| 6 | 12 | 1 |

Samen 12 getallen.

**b.** (T1) 12 maal 4 is 48 bits. Zonder: 12 maal 6 is 72 bits. Dus 24 bits minder.

**c.** (T2) Eerste rij `#.#.#.#.#.#.` is 0 1 1 1 1 1 1 1 1 1 1 1 1 (dertien getallen: eerst 0, dan twaalf stukken van 1). De rijen die met wit beginnen hebben twaalf getallen. Drie rijen van 13 en drie van 12: 75 getallen, 300 bits. Dat is meer dan 72. Run-length maakt een dambord dus groter.

## Opdracht 3

**a.** (T1) 111 is storm, 0 is zon, 10 is wolk, 0 is zon, 110 is regen: storm, zon, wolk, zon, regen.

**b.** (T1) 10 maal 1 + 8 maal 2 + 4 maal 3 + 2 maal 3 = 10 + 16 + 12 + 6 = 44 bits. De vaste code: 24 maal 2 = 48 bits.

**c.** (I) 24 maal 3 = 72 bits, meer dan 48. De codes zijn gemaakt voor een gewone dag waarop zon het vaakst voorkomt. Is de dag heel anders, dan kost het meer.

## Opdracht 4

**a.** (T2)

| Bestand | Uitkomst | Waarom |
| --- | --- | --- |
| Programmacode | zonder verlies | één veranderd teken kan het programma stukmaken |
| Vakantiefoto in een chat | met verlies mag | een klein verschil zie je niet |
| Streaming muziek | met verlies mag | je oor hoort het weggelaten deel niet |
| Rekenblad met cijfers | zonder verlies | een ander cijfer is een andere uitkomst |
| Röntgenfoto voor een arts | zonder verlies (of heel voorzichtig) | een klein detail kan van belang zijn; hier zijn goede redenen voor beide kanten, het gaat om de redenering |
| Logo met drie kleuren | zonder verlies | grote vlakken, run-length werkt goed en randen blijven scherp |

**b.** (T2)

1. 1 411 200 maal 60 gedeeld door 8 is 10 584 000 bytes, ongeveer 10,6 megabyte.
2. 128 000 maal 60 gedeeld door 8 is 960 000 bytes, ongeveer 0,96 megabyte.
3. 1 411 200 gedeeld door 128 000 is ongeveer 11 keer.
4. 3,5 minuut is 210 seconde: 128 000 maal 210 gedeeld door 8 is 3 360 000 bytes, dus 3,36 megabyte. 1000 gedeeld door 3,36 is ongeveer 297, dus 297 liedjes.

## Opdracht 5

**a.** (T1) 20 maal 3 = 60 bits.

**b.** (T2) Aantallen: G 9, B 6, C 3, D 1, E 1.

1. Laagste twee: D (1) en E (1): samen 2.
2. Laagste twee nu: het stuk van 2 en C (3): samen 5.
3. Laagste twee nu: het stuk van 5 en B (6): samen 11.
4. Twee over: G (9) en het stuk van 11: samen 20. De wortel.

Bij elke stap is de keuze eenduidig, er is geen gelijkspel.

**c.** (T1) Eén mogelijkheid (links 0, rechts 1): G 0, B 10, C 110, D 1110, E 1111. Andere keuzes van links en rechts geven andere codes met dezelfde lengtes.

**d.** (T1) 9 maal 1 + 6 maal 2 + 3 maal 3 + 1 maal 4 + 1 maal 4 = 9 + 12 + 9 + 4 + 4 = 38 bits. Dat is 22 bits minder dan 60.

**e.** (I) Alle meldingen hangen aan een blad. Een blad heeft geen kinderen, dus de weg naar een blad kan nooit het begin zijn van de weg naar een ander blad.

## Opdracht 6

**a.** (T1) `[8, 4, 12]` en `[0, 4, 4, 4, 4, 4, 4]`.

**b.** (T2) Een mogelijke oplossing (getest):

```python
def terug(lijst):
    rij = ""
    kleur = "."
    for lengte in lijst:
        rij += kleur * lengte
        kleur = "#" if kleur == "." else "."
    return rij
```

## Opdracht 7

**a.** (T1) 2 tot de macht 3 is 8 bitrijen van 3 bits. Korter: 1 (lege rij) + 2 + 4 = 7.

**b.** (I) Er zijn 8 mogelijke bestanden maar 7 kortere uitkomsten. Twee verschillende bestanden zouden dezelfde uitkomst krijgen, en dan kun je niet meer zien welk van de twee het was.

**c.** (I) 2 tot de macht n rijen van n bits, en 1 + 2 + 4 + ... + 2 tot de macht (n min 1) is 2 tot de macht n min 1 korter. Altijd één te weinig.

**d.** (I) Echte bestanden zijn geen willekeurige bits: ze hebben herhaling (tekst, lege vlakken). Zip maakt die bestanden kleiner en andere ongeveer even groot of iets groter.

## Exit-ticket

1. (T1, doel 1) 0 6 12 6: nul wit, 6 zwart, 12 wit, 6 zwart: `######............######`. Veelgemaakte fout: 6 wit, 12 zwart, 6 wit (het eerste getal als wit gelezen terwijl het 0 is).
2. (T1, doel 2) 1011100: 10 wolk, 111 storm, 0 zon, 0 zon. Veelgemaakte fouten: de bits één voor één lezen en storm missen, of 10 1 1 1 als aparte symbolen.
3. (R, doel 3) Bij foto, geluid en film als je het verschil niet merkt. Nooit bij tekst, programma's of getallen. Veelgemaakte fouten: "altijd" en "nooit".
4. Open vraag, geen label. Noteer per vraag het percentage goed en fout.
