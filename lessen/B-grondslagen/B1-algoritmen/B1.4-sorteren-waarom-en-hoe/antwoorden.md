# Antwoorden B1.4: Sorteren: een lijst op volgorde zetten

## Sorteer de kaartjes

Beginvolgorde 61, 18, 4, 37, 12, 29, 85, 50. Het kan met **7 wissels**, en niet met minder. Sorteren door selectie doet precies 7 wissels:

| ronde | kleinste (op plek) | wissel | rij na de ronde |
| --- | --- | --- | --- |
| 1 | 4 (plek 2) | 0 en 2 | 4 18 61 37 12 29 85 50 |
| 2 | 12 (plek 4) | 1 en 4 | 4 12 61 37 18 29 85 50 |
| 3 | 18 (plek 4) | 2 en 4 | 4 12 18 37 61 29 85 50 |
| 4 | 29 (plek 5) | 3 en 5 | 4 12 18 29 61 37 85 50 |
| 5 | 37 (plek 5) | 4 en 5 | 4 12 18 29 37 61 85 50 |
| 6 | 50 (plek 7) | 5 en 7 | 4 12 18 29 37 50 85 61 |
| 7 | 61 (plek 7) | 6 en 7 | 4 12 18 29 37 50 61 85 |

Voor de docent: in deze beginvolgorde zet elke wissel precies één kaartje goed (de kaartjes vormen één cyclus van acht). Daarom is 7 het minimum.

Vraagt iemand waarom het niet met 6 kan? Volg de kaartjes: 61 hoort op plek 6, daar ligt 85. Die hoort op plek 7, daar ligt 50. Ga zo door en je komt langs alle acht kaartjes terug bij 61: één kring van acht. Een wissel knipt hoogstens één kring in tweeën. Aan het eind is elk kaartje een eigen kring, dus zijn er minstens 7 wissels nodig.

## Opdracht 1

(T1)

| ronde | ongesorteerd deel begint op plek | kleinste (op plek) | wissel plek ... met plek ... | rij na de ronde |
| --- | --- | --- | --- | --- |
| 1 | 0 | 8 (plek 3) | 0 met 3 | 8 16 33 41 27 12 |
| 2 | 1 | 12 (plek 5) | 1 met 5 | 8 12 33 41 27 16 |
| 3 | 2 | 16 (plek 5) | 2 met 5 | 8 12 16 41 27 33 |
| 4 | 3 | 27 (plek 4) | 3 met 4 | 8 12 16 27 41 33 |
| 5 | 4 | 33 (plek 5) | 4 met 5 | 8 12 16 27 33 41 |

Veelgemaakte fouten: in ronde 2 de kleinste naar plek 0 wisselen (dan raak je 8 weer kwijt); in ronde 3 de 16 zoeken op plek 1, waar hij in het begin stond.

## Opdracht 2

**a.** (T1)

| ronde | kleinste (op plek) | wissel | rij na de ronde |
| --- | --- | --- | --- |
| 1 | 1 (plek 3) | 0 met 3 | 1 4 7 9 8 2 |
| 2 | 2 (plek 5) | 1 met 5 | 1 2 7 9 8 4 |
| 3 | 4 (plek 5) | 2 met 5 | 1 2 4 9 8 7 |
| 4 | 7 (plek 5) | 3 met 5 | 1 2 4 7 8 9 |
| 5 | 8 (plek 4) | geen | 1 2 4 7 8 9 |

Vier wissels.

**b.** (T1) Vier rondes en nul wissels.

**c.** (T2) Nee. Het zoekt in elke ronde toch de kleinste, en bekijkt daarvoor alle getallen van het ongesorteerde deel.

## Opdracht 3

**a.** (T1)

| i | `lijst[i]` | `lijst[plek_kleinste]` | kleiner? | `plek_kleinste` |
| --- | --- | --- | --- | --- |
| start | | | | 1 |
| 2 | 25 | 12 | nee | 1 |
| 3 | 9 | 12 | ja | 3 |
| 4 | 14 | 9 | nee | 3 |

De functie geeft **3** terug: de 9. De 30 op plek 0 doet niet mee, want het deel begint bij `start` = 1.

**b.** (T2) Met `>` vindt `plek_van_kleinste` de plek van de grootste. `sorteer` zet dan elke ronde de grootste vooraan: de lijst wordt `[7, 6, 4, 3, 1]`, van groot naar klein. (De naam van de functie klopt dan niet meer.)

**c.** (I) Na n − 1 rondes liggen de eerste n − 1 plekken goed. De laatste kaart is dan vanzelf de grootste. Met `len(lijst)` gaat het niet mis: in de laatste ronde is `range(start + 1, len(lijst))` leeg, `plek_van_kleinste` geeft `start` terug en de kaart wordt met zichzelf gewisseld. Dat is één ronde werk voor niets.

## Opdracht 4

(T2)

| soort | lijst vooraf | verwacht na `sorteer` | gekregen |
| --- | --- | --- | --- |
| gewoon | `[41, 16, 33, 8, 27, 12]` | `[8, 12, 16, 27, 33, 41]` | idem |
| rand: al gesorteerd | `[10, 20, 30, 40, 50]` | `[10, 20, 30, 40, 50]` | idem |
| rand: omgekeerd | `[50, 40, 30, 20, 10]` | `[10, 20, 30, 40, 50]` | idem |
| rand: dubbele getallen | `[3, 1, 3, 2]` | `[1, 2, 3, 3]` | idem |
| rand: één element | `[5]` | `[5]` | idem |
| rand: lege lijst | `[]` | `[]` | idem |

Bij de lege lijst is `len(lijst) - 1` gelijk aan −1, en `range(-1)` levert niets: de lus begint niet. Bij één element levert `range(0)` niets.

Veelgemaakte fout: `print(sorteer(getallen))`. Dat print `None`, want `sorteer` geeft niets terug. Hij verandert de lijst zelf, net als `shuffle` uit D1.21.

## Opdracht 5

**a.** (T1) Nee. Eén keer lineair zoeken kost hoogstens 28 vergelijkingen; sorteren kost meer, want de eerste ronde bekijkt alle 28 namen al (27 vergelijkingen).

**b.** (T1) Ja. De app zoekt heel vaak in dezelfde lijst. Eén keer sorteren, daarna elke zoekvraag binair: ongeveer 18 vergelijkingen in plaats van tot 200 000.

**c.** (T2) Ja, maar om een andere reden: de volgorde is hier zelf het doel. Je wilt de scores gesorteerd laten zien.

**d.** (T2) Nee. Voor optellen maakt de volgorde niets uit.

Bij b: het rijtje 200 000, 100 000, …, 3, 1 telt 18 getallen, dus hoogstens 18 vergelijkingen. Een antwoord als "een stuk of twintig" is goed.

## Opdracht 6

**a.** (T2) Het linkerdeel is gesorteerd, en elke kaart links is kleiner dan of gelijk aan elke kaart rechts. Daarom hoeft een kaart in het linkerdeel nooit meer te verhuizen.

**b.** (I) Elke ronde doet hoogstens één wissel, en er zijn n − 1 rondes.

**c.** (T2) Bijvoorbeeld 4, 12, 18, 29, 37, 50, 85, 61: alleen 85 en 61 staan verkeerd. Elke rij waarin precies twee kaartjes verwisseld zijn, is goed.

**d.** (I) Ja. Bij 4, 12, 18, 29, 37, 50, 85, 61 ligt in ronde 1 tot en met 6 de kleinste al vooraan, dus er wordt niet gewisseld. In ronde 7 wisselen 85 en 61. Het algoritme bekijkt wel in elke ronde alle kaarten rechts.

## Opdracht 7

**a.** (T2) `["Daan", "Noor", "Sam", "Yara"]`. Python kan teksten vergelijken met `<`: in alfabetische volgorde, teken voor teken. Let op: hoofdletters komen voor kleine letters, dus `"yara"` zou achter `"Yara"` en ook achter `"Sam"` komen.

**b.** (I) Bijvoorbeeld `2 1 1`. Sorteren door selectie doet twee wissels: eerst `1 2 1`, dan `1 1 2`. Met één wissel kan het ook: wissel plek 0 met plek 2.

## Exit-ticket

1. (T1) Doel 2. Na ronde 1: `1 4 6 7 3` (de kleinste is 1 op plek 2, wissel met plek 0). Na ronde 2: `1 3 6 7 4` (de kleinste van de rest is 3 op plek 4, wissel met plek 1). Veelgemaakte fouten: `1 6 4 7 3` na ronde 1 (opschuiven in plaats van wisselen) en `1 3 4 6 7` na ronde 2 (in het hoofd doorgesorteerd).
2. (T2) Doel 1. Daarna kan de app binair zoeken: zo'n 20 vergelijkingen per zoekvraag in plaats van tot een miljoen. Het sorteren gebeurt maar één keer, het zoeken heel vaak. Veelgemaakte antwoorden: "sorteren is sneller dan zoeken" (ronde 1 kost al evenveel als één keer lineair zoeken) en "dan staat de lijst netjes", zonder binair zoeken te noemen.
3. Eigen antwoord, zonder label. Gebruik de antwoorden voor de start van B1.5.
