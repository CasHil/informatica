# Antwoorden O2.2: Een gebruikerstest afnemen: waarnemen en meten

## Opdracht 1

(T1) Een goed voorbeeld. Andere formuleringen zijn ook goed, als twee waarnemers ze op dezelfde manier toepassen.

| Regel | Afspraak |
| --- | --- |
| Start | de tester legt de taakkaart neer |
| Stop | het scherm toont "Pas aangevraagd" |
| Fout | een tik op een knop die niet naar het doel leidt; Terug telt niet |

Veelgemaakte fouten: "start als de tester begint" (dat zie je niet), "stop als de tester klaar is" (wat is klaar?) en "fout is als de tester het niet snapt" (een oordeel).

## Opdracht 2

**a.** (T1)

| Telblad | Mees |
| --- | --- |
| Start | 0:09 |
| Stop | 1:26 |
| Tijd in seconden | 77 |
| Gelukt binnen 90 seconden? | ja |
| Fouten | 2 (Mijn boeken en Instellingen) |

Nagerekend: 1:26 is 86 seconden, min 9 is 77. Menu, Mijn pas, Nieuwe pas aanvragen en Bevestigen leiden naar het doel. Terug (twee keer) is herstel.

Veelgemaakte fouten: de tijd vanaf 0:00 rekenen (86), Terug als fout tellen (4 fouten).

**b.** (T2) Nee. Het is geen tik, dus volgens de regel geen fout. Het is wel een waarneming: schrijf het op als opmerking bij 1:10. Het kan wijzen op een probleem met betalen.

## Opdracht 3

**a.** (T1)

| # | punten Noor | punten Daan |
| --- | --- | --- |
| 1 | 4 | 2 |
| 2 | 4 | 2 |
| 3 | 3 | 1 |
| 4 | 3 | 1 |
| 5 | 4 | 2 |
| 6 | 3 | 1 |
| 7 | 3 | 1 |
| 8 | 3 | 1 |
| 9 | 3 | 1 |
| 10 | 4 | 1 |

**b.** (T1)

| | Noor | Daan |
| --- | --- | --- |
| Totaal van de punten | 34 | 13 |
| Score (maal 2,5) | 85 | 32,5 |

**c.** (T1) (85 + 32,5) / 2 = 58,75.

**d.** (I) Nee. De twee scores liggen ver uit elkaar, en een gemiddelde van twee testers zegt weinig. Noem beide scores en het aantal testers. Zoek in de waarnemingen bij Daan wat er misging.

Veelgemaakte fouten: de even stellingen niet omdraaien (dan krijgt Daan een veel te hoge score) en de maal 2,5 vergeten.

## Opdracht 4

**a.** (T1) (62 + 70 + 75 + 80 + 240) / 5 = 527 / 5 = 105,4 seconden.

**b.** (T1) 75 seconden.

**c.** (T1) Vier testers (62, 70, 75 en 80). Dus ja: 4 van de 5 binnen 120 seconden.

**d.** (I) "4 van de 5 binnen 120 seconden", de mediaan (75 seconden) en de langste tijd (240 seconden). Het gemiddelde van 105,4 seconden lijkt dicht bij de grens, maar bijna iedereen zat er ruim onder: één tester trekt het omhoog.

**e.** (I) De waarnemingen op het telblad van die tester: wat gebeurde er? Waarschijnlijk liep hij tegen een probleem aan dat de anderen niet tegenkwamen.

Veelgemaakte fout: de vijfde tester wegstrepen als "uitschieter".

## Opdracht 5

**a.** (T2) `0 % 2 == 0` (stelling 1, oneven) en `1 % 2 == 1` (stelling 2, even). Eén mogelijke oplossing, met **c** erbij:

```python
def sus(antwoorden):
    totaal = 0
    for plek in range(len(antwoorden)):
        if plek % 2 == 0:
            totaal = totaal + antwoorden[plek] - 1
        else:
            totaal = totaal + 5 - antwoorden[plek]
    return totaal * 2.5

def gemiddelde_sus(lijst_met_testers):
    scores = []
    for antwoorden in lijst_met_testers:
        scores.append(sus(antwoorden))
    return sum(scores) / len(scores)
```

Veelgemaakte fout: `plek % 2 == 1` voor de oneven stellingen. Plek 0 is stelling 1, dus de oneven stellingen staan op plek 0, 2, 4, 6 en 8.

**b.** (T1) Ja: `sus([5, 1, 4, 2, 5, 2, 4, 2, 4, 1])` geeft `85.0` (Noor) en `sus([3, 3, 2, 4, 3, 4, 2, 4, 2, 4])` geeft `32.5` (Daan).

**c.** (T2) `gemiddelde_sus` hierboven. Met Noor en Daan geeft hij `58.75`.

## Opdracht 6

**a.** (T2) Altijd 50, welk cijfer Sam ook kiest.

**b.** (I) Noem het cijfer x. De vijf oneven stellingen geven samen 5 × (x min 1) punten. De vijf even stellingen geven samen 5 × (5 min x) punten. Samen is dat altijd 20 punten, en 20 × 2,5 = 50.

**c.** (I) Een goed antwoord kijkt naar de losse antwoorden. Wie goed leest, is het met een positieve en een negatieve stelling zelden even sterk eens. Sam heeft tien keer hetzelfde cijfer. Iemand die overal 3 kiest, kan wel echt neutraal zijn: vraag dan door.

## Exit-ticket

1. (R) Doel 1. Anders vinden twee waarnemers een ander getal voor dezelfde sessie. Veelgemaakte fout: "dan is het eerlijker", zonder de twee waarnemers.
2. (T2) Doel 2. De tijd, met een meetregel voor start en stop. Dat is gedrag: de tester doet het. Wie ook "taak gelukt" noemt, heeft ook gelijk. Veelgemaakte fout: tevredenheid (een mening).
3. (T1) Doel 3. 4 punten: stelling 1 geeft 1 min 1 = 0, stelling 2 geeft 5 min 1 = 4. Veelgemaakte fouten: 0 (stelling 2 niet omgedraaid) en 8 (stelling 1 ook omgedraaid).

## Bij de slides

| Moment | Goed | Toelichting |
| --- | --- | --- |
| 1 (slide 7) | B | Twee waarnemers zien dezelfde tik en weten of die naar het doel leidt |
| 2 (slide 9) | C | Gelukt (ja of nee) en de tijd |
| 3 (slide 11) | D | Even stelling: 5 min 5 is 0 |
| 4 (slide 13) | C | Alleen de 2 foute knoppen tellen, Terug niet |
| 5 (slide 14) | zie opdracht 1 | Start en stop op iets wat je ziet, fout als een tik |

Slide 3: waarnemer A vindt 125 seconden, niet gelukt, 4 fouten (Leen af, Mijn boeken en twee keer Terug). Waarnemer B vindt 115 seconden, gelukt, 2 fouten (Leen af en Mijn boeken). Slide 10: totaal 29, score 72,5. Slide 12: Daan, start 0:08, stop 1:03, 55 seconden, gelukt, 1 fout.
