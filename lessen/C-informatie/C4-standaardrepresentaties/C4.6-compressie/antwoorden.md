# Antwoorden C4.6: Compressie: bestanden kleiner maken

Alle getallen en de code zijn met Python nagerekend.

## Opdracht 1

**a.** (T1) 8 4 12 (8 + 4 + 12 = 24).

**b.** (T1) 0 4 4 4 4 4 4. De rij begint met zwart, dus het eerste getal is 0.

**c.** (T1) 6 10 6 2 (6 + 10 + 6 + 2 = 24).

**d.** (T1)

1. `###.........###.........` (het eerste getal is 0, dus de rij begint met zwart)
2. `....######....##........`

Veelgemaakte fout: de kleur van het eerste getal vergeten. Controleer altijd of de som 24 is.

## Opdracht 2 (havo)

**a.** (T1)

| rij | stukken |
| --- | --- |
| 1 | 12 |
| 2 | 12 |
| 3 | 5 2 5 |
| 4 | 4 4 4 |
| 5 | 5 2 5 |
| 6 | 12 |

**b.** (T1) Samen 12 getallen. 12 × 4 = **48 bits**.

**c.** (T1) 12 × 6 = **72 bits**. Met stukken scheelt het 24 bits.

**d.** (T2) 0 1 1 1 1 1 1 1 1 1 1 1 1: eerst een 0, dan twaalf stukken van 1. Dat zijn dertien getallen.

**e.** (T2) **Nee.** De rijen die met zwart beginnen, hebben 13 getallen, de rijen die met wit beginnen 12. Drie rijen van 13 en drie van 12 is 75 getallen, dus 75 × 4 = 300 bits. Dat is meer dan 72: run-length maakt een dambord groter.

## Opdracht 3

**a.** (T1) 111 storm, 0 zon, 10 wolk, 0 zon, 110 regen: **storm, zon, wolk, zon, regen**.

**b.** (T1) 10 × 1 + 8 × 2 + 4 × 3 + 2 × 3 = 10 + 16 + 12 + 6 = **44 bits**.

**c.** (T1) 24 × 2 = **48 bits**.

**d.** (T2) (vwo) 24 × 3 = **72 bits**.

**e.** (I) (vwo) De codes zijn gemaakt voor een gewone dag, met veel zon. Is de dag heel anders, dan kost het meer dan de vaste code.

## Opdracht 4

**a.** (T2)

| Bestand | Uitkomst | Waarom |
| --- | --- | --- |
| Programmacode | alleen zonder verlies | één ander teken kan het programma stukmaken |
| Vakantiefoto in een chat | met verlies mag | een klein verschil zie je niet |
| Muziek die je streamt | met verlies mag | je oor hoort het weggelaten deel niet |
| Rekenblad met cijfers | alleen zonder verlies | een ander cijfer is een andere uitkomst |
| Röntgenfoto voor een arts | alleen zonder verlies (of heel voorzichtig) | een klein detail kan belangrijk zijn; beide kanten zijn te verdedigen, het gaat om de redenering |
| Logo met drie kleuren | liefst zonder verlies | een klein verschil valt op in grote vlakken; met een goede reden mag het andere antwoord ook |

**b.** (T2) 1 411 200 × 60 / 8 = 10 584 000 bytes, ongeveer **10,6 megabyte**.

**c.** (T2) 128 000 × 60 / 8 = 960 000 bytes, ongeveer **0,96 megabyte**.

**d.** (T2) 1 411 200 / 128 000 is ongeveer **11 keer**.

**e.** (T2) 3,5 minuut is 210 seconden: 128 000 × 210 / 8 = 3 360 000 bytes, dus 3,36 megabyte. 1000 / 3,36 is ongeveer 297,6, dus **297 liedjes**.

## Opdracht 5 (vwo)

**a.** (T1) 20 × 3 = **60 bits**.

**b.** (T2)

1. D (1) en E (1): samen 2.
2. Het stuk van 2 en C (3): samen 5.
3. Het stuk van 5 en B (6): samen 11.
4. G (9) en het stuk van 11: samen 20. Dat is de wortel.

Bij elke stap is de keuze eenduidig; er is geen gelijkspel.

**c.** (T1) Eén mogelijkheid: G 0, B 10, C 110, D 1110, E 1111. Andere keuzes voor links en rechts geven andere codes met dezelfde lengtes.

**d.** (T1) 9 × 1 + 6 × 2 + 3 × 3 + 1 × 4 + 1 × 4 = 9 + 12 + 9 + 4 + 4 = **38 bits**. Dat is **22 bits** minder dan 60.

**e.** (I) Elke melding hangt aan een blad. Een blad heeft geen kinderen, dus de weg naar een blad is nooit het begin van de weg naar een ander blad.

## Opdracht 6 (extra)

**a.** (T1) `[8, 4, 12]` en `[0, 4, 4, 4, 4, 4, 4]`.

**b.** (T1) Verander `kleur = "."` in `kleur = "#"`. Dan geeft `stukken("####....####....####....")` de lijst `[4, 4, 4, 4, 4, 4]` terug (geen 0 meer vooraan).

**c.** (T2) Een mogelijke oplossing:

```python
def terug(lijst):
    rij = ""
    kleur = "."
    for lengte in lijst:
        rij += kleur * lengte
        kleur = "#" if kleur == "." else "."
    return rij
```

## Opdracht 7 (vwo, havo extra)

**a.** (T1) 2 tot de macht 3 = **8** bitrijen van 3 bits. Korter: 1 (de lege rij) + 2 + 4 = **7**.

**b.** (I) Er zijn 8 bestanden van 3 bits, maar maar 7 kortere uitkomsten. Twee verschillende bestanden krijgen dan dezelfde uitkomst, en dan weet je niet meer welke van de twee het was.

**c.** (I) 2 tot de macht n rijen van n bits. Korter: 1 + 2 + 4 + … + 2 tot de macht (n − 1) = 2 tot de macht n, min 1. Altijd één te weinig.

**d.** (I) Echte bestanden zijn geen willekeurige bits: er zit herhaling in (tekst, lege vlakken). Zip maakt die bestanden kleiner, en andere bestanden ongeveer even groot of iets groter.

## Exit-ticket

1. (T1, doel 1) 0 6 12 6: nul wit, 6 zwart, 12 wit, 6 zwart: `######............######`. Veelgemaakte fout: 6 wit, 12 zwart, 6 wit (het eerste getal als wit gelezen, terwijl het 0 is).
2. (T1, doel 2) 1011100: 10 wolk, 111 storm, 0 zon, 0 zon. Veelgemaakte fouten: de bits één voor één lezen en storm missen.
3. (R, doel 3) Bij foto, geluid en film, als je het verschil niet merkt. Nooit bij tekst, programma's of getallen. Veelgemaakte fouten: "altijd" en "nooit".
4. Open vraag, geen label. Noteer per vraag het percentage goed en fout.
