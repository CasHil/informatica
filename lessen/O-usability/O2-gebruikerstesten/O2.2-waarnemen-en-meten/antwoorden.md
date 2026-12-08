# Antwoorden O2.2: Waarnemen en meten

## Opdracht 1

(T1) Goede voorbeelden (ook andere formuleringen zijn goed als twee waarnemers ze op dezelfde manier toepassen):

| Regel | Afspraak |
| --- | --- |
| Start | de tester legt de taakkaart neer |
| Stop | het scherm toont "Pas aangevraagd" |
| Fout | een tik op een knop die niet naar het doel leidt; Terug telt niet |

Veelgemaakte fouten: "start als de tester begint" (geen gebeurtenis die je ziet), "stop als de tester klaar is" (wat betekent klaar?), "fout is als de tester het niet snapt" (een oordeel).

## Opdracht 2

(T1) | Telblad | Mees |
| --- | --- |
| Start | 0:09 |
| Stop | 1:26 |
| Tijd in seconden | 77 |
| Gelukt binnen 90 s | ja |
| Fouten | 2 (Mijn boeken en Instellingen) |

Nagerekend: 1:26 is 86 seconden, min 9 is 77. De tik op Menu en Mijn pas en Nieuwe pas aanvragen leiden naar het doel; Terug (twee keer) is herstel.

**b.** (T2) De zin komt in de kolom "opmerkingen" bij 1:10. Het is een waarneming (wat Mees zegt), geen tik, dus geen fout volgens de regel. Het is wel nuttig voor later: het kan wijzen op een probleem met de betaling.

Veelgemaakte fouten: de tijd van 0:00 af rekenen (86 in plaats van 77), Terug als fout tellen (4 fouten), de uitspraak van Mees als fout tellen.

## Opdracht 3

Punten per stelling (oneven: antwoord min 1; even: 5 min antwoord):

| # | Noor | Daan |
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

**a.** (T1)

| | Noor | Daan |
| --- | --- | --- |
| Totaal van de punten | 34 | 13 |
| Score (maal 2,5) | 85 | 32,5 |

**b.** (T1) (85 + 32,5) / 2 = 58,75 (afgerond 58,8).

**c.** (I) Eerst iets anders doen. Een gemiddelde van twee testers zegt weinig; de twee scores liggen ver uit elkaar. Zoek op het telblad en in de waarnemingen bij Daan wat er misging, en kijk of dat bij Noor niet gebeurde. Rapporteer ook het aantal testers.

Veelgemaakte fouten: de even stellingen niet omdraaien (dan krijgt Daan een veel te hoge score), vergeten maal 2,5 te doen, het gemiddelde zonder het aantal testers noemen.

## Opdracht 4

**a.** (T1) Gemiddelde: (62 + 70 + 75 + 80 + 240) / 5 = 527 / 5 = 105,4 seconden. Mediaan: 75 seconden.

**b.** (T1) Ja. Vier testers (62, 70, 75, 80) deden het binnen 120 seconden, de vijfde (240) niet: 4 van de 5.

**c.** (I) Rapporteer "4 van de 5 binnen 120 seconden, de langste tijd 240 seconden", en noem de mediaan (75 s). Het gemiddelde (105,4 s) lijkt dicht bij de grens, maar bijna alle testers zaten er ruim onder: één tester trekt het op. Zoek bij de tester met 240 seconden op wat er gebeurde: de waarnemingen op het telblad. Dat is waarschijnlijk een probleem dat de anderen niet raakten.

Veelgemaakte fout: alleen het gemiddelde rapporteren ("105 seconden, dus bijna te traag") of de vijfde tester wegstrepen als "uitschieter".

## Opdracht 5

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

**a.** (T2) De functie hierboven.

**b.** (T1) `sus([4, 2, 5, 1, 4, 3, 3, 3, 4, 2])` geeft `72.5`. Ook goed: `sus` van Noor geeft `85.0` en van Daan `32.5`; `gemiddelde_sus` van die twee geeft `58.75`.

Veelgemaakte fout: `plek % 2 == 1` voor de oneven stellingen. Plek 0 is stelling 1, dus plek 0, 2, 4 enzovoort hebben `% 2 == 0`.

**c.** (T2) `gemiddelde_sus` hierboven.

## Exit-ticket

1. (R) Doel 1. Anders vinden twee waarnemers voor dezelfde sessie een ander getal. Een meting is een getal dat iedere waarnemer vindt, en dat kan alleen met regels vooraf. Veelgemaakte fout: "dan is het eerlijker" of "dan weet je wanneer je moet beginnen", zonder het idee van twee waarnemers.
2. (T2) Doel 2. De tijd (met een meetregel voor start en stop). Dat is gedrag: de tester doet het, hij zegt het niet. Wie ook "taak gelukt" noemt, heeft ook gelijk. Veelgemaakte fouten: tevredenheid kiezen (een mening, geen tijd) of "de tester zegt het" bij een tijd.
3. (T1) Doel 3. 4 punten samen: stelling 1 is antwoord min 1 is 0, stelling 2 is 5 min antwoord is 4. Wie erbij zegt dat je alle tien de punten optelt en maal 2,5 doet, heeft het hele recept. Veelgemaakte fouten: 0 (stelling 2 niet omgedraaid: 0 + 0) of 8 (stelling 1 omgedraaid: 4 + 4).

## Wat bij de controlemomenten hoort

| Moment | Goed | Toelichting |
| --- | --- | --- |
| 1 (slide 7) | B | Twee waarnemers zien dezelfde tik en weten of die naar het doel leidt |
| 2 (slide 9) | C | Gelukt (ja of nee) en de tijd |
| 3 (slide 11) | D | Even stelling: 5 min 5 is 0 |
| 4 (slide 13) | C | Alleen de 2 foute knoppen tellen; Terug niet |
| 5 (slide 14) | zie opdracht 1 | Start en stop op iets wat je ziet, fout als een tik |

Slide 3: waarnemer A vindt 125 seconden, nee, 4 fouten (Leen af, Mijn boeken en twee keer Terug). Waarnemer B vindt 115 seconden, ja, 2 fouten (Leen af en Mijn boeken). Slide 10: totaal 29, score 72,5. Slide 12: Daan, start 0:08, stop 1:03, 55 seconden, gelukt, 1 fout.
