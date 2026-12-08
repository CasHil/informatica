# Antwoorden O2.1: Een gebruikerstest opzetten

## Opdracht 1

(T2) Goede voorbeelden (er zijn er veel):

- "Je komt morgenochtend om acht uur aan op het station en wilt de stad in. Zorg dat er een fiets voor je klaarstaat."
- "Je hebt een afspraak om negen uur in de stad. Zorg dat je er op tijd bent, zonder bus."

Controle: er staat een doel (een fiets, de stad in), een situatie (morgenochtend, afspraak) en geen schermwoorden.

Veelgemaakte fouten: "Huur een fiets via de app" (noemt de actie), "Open de app en kies Fiets huren" (een aanwijzing), "Kijk of de knop Huren werkt" (een vraag aan het product).

## Opdracht 2

(T2) Een goed testplan (andere antwoorden zijn goed als alle vijf vakken kloppen):

1. **Vraag.** Kunnen bezoekers die de stad niet kennen binnen 2 minuten zonder hulp een deelfiets huren? Gelukt bij 4 van de 5 testers.
2. **Testers.** Vijf mensen die voor het eerst in de stad zijn en Fietsklik niet kennen (bijvoorbeeld gasten van de school, bezoekers, een ouder uit een andere stad). Plan B: een klasgenoot die de stad niet goed kent; in het verslag staat dat het een klasgenoot was.
3. **Taak.** Het scenario van opdracht 1.
4. **Draaiboek.** 1 Ik test de app, niet jou. 2 Denk hardop. 3 Je mag altijd stoppen. 4 Je naam komt niet in het verslag.
5. **Proefronde.** Eén klasgenoot of familielid. Ik wil zien of de taak duidelijk is zonder dat ik hoef uit te leggen, en of 2 minuten haalbaar is.

Wat ik controleer: de vraag heeft wie, taak, tijd en aantal; de taak bevat geen schermwoorden; de testers zijn de doelgroep en kennen de app niet; het draaiboek heeft stoppen en privacy; de proefronde wordt niet meegeteld.

Veelgemaakte fouten: "klasgenoten" als doelgroep opschrijven; een vraag zonder criterium ("werkt het huren goed?"); de proefronde meetellen; geen toestemming in het draaiboek.

## Opdracht 3

**a.** (T1) Nagerekend met `1 - (1 - p) ** n` voor n = 5.

| probleem | p | kans dat 5 testers het vinden |
| --- | --- | --- |
| zit op het beginscherm | 0,50 | 97% |
| een gemiddeld probleem | 0,31 | 84% |
| een zeldzame handeling | 0,10 | 41% |

De zin (I): vijf testers vinden de grote, makkelijke problemen bijna zeker, maar een zeldzaam probleem mis je meer dan de helft van de keren. "Vijf is genoeg" geldt voor problemen die veel gebruikers raken, niet voor problemen die weinig mensen raken (die kunnen toch ernstig zijn). Ook goed: het is een gemiddelde uit andere projecten, en de formule gaat ervan uit dat testers onafhankelijk zijn.

**b.** (T2)

```python
for p in (0.5, 0.31, 0.1, 0.05):
    n = 1
    while 1 - (1 - p) ** n < 0.8:
        n = n + 1
    print(p, n)
```

Uitvoer: 0.5 3, 0.31 5, 0.1 16, 0.05 32 (elk paar op een eigen regel). Een zeldzaam probleem vraagt veel meer testers; dat is het argument om bij zo'n probleem een gerichte taak te schrijven in plaats van meer mensen uit te nodigen.

Veelgemaakte fout: `1 - (1 - p) * n` (vermenigvuldigen in plaats van de macht): dan wordt de kans groter dan 1.

## Opdracht 4

(T2) Eigen antwoord. Een goed antwoord noemt iets wat de proefpersoon zei of deed (een waarneming) en een verandering die daaruit volgt, bijvoorbeeld: "Mijn moeder vroeg wat 'Fiets huren' bedoelde bij 'scan'. Ik haal 'scan' uit het scenario." Een antwoord als "mijn moeder is niet handig" is een oordeel over de tester.

## Exit-ticket

1. (T1) Doel 1. Bijvoorbeeld: "Je bent je pas kwijt. Zorg dat er een nieuwe komt." Een doel en een situatie, zonder Mijn boeken of Pas aanvragen. Veelgemaakte fouten: "Open Mijn boeken en kies Pas aanvragen" (een aanwijzing), "Vraag een pas aan via de app" (noemt de actie van het scherm).
2. (T1) Doel 2. Bijvoorbeeld: "Kunnen leden van 60 jaar of ouder binnen 3 minuten zonder hulp een boek laten vasthouden? Gelukt bij 4 van de 5 testers." Wie, taak, tijd, aantal. Veelgemaakte fouten: "Is de app handig voor ouderen?" (geen tijd of aantal), "Werkt het goed?" (niet te beantwoorden).
3. (R) Doel 3. Ze zijn jong en kennen apps, dus ze lopen niet vast waar de doelgroep vastloopt. Een zin uit het draaiboek: ik test de app, niet jou; denk hardop; je mag altijd stoppen; je naam komt niet in het verslag. Veelgemaakte fouten: alleen "ze zijn jong" zonder te zeggen dat ze daardoor niet vastlopen waar de doelgroep vastloopt; een zin die niet uit het draaiboek komt ("doe maar rustig aan").

## Wat bij de controlemomenten hoort

| Moment | Goed | Toelichting |
| --- | --- | --- |
| 1 (slide 8) | C | Doel in een situatie, geen schermwoorden |
| 2 (slide 10) | A | Wie, taak, tijd, aantal |
| 3 (slide 12) | B | Doelgroep, en de app is nieuw voor hen |
| 4 (slide 15) | D | De proefronde test de test |
| 5 (slide 16) | zie opdracht 1 | Doel, situatie, geen schermwoorden |

Slide 4: taak A geeft 6 van 6, taak B geeft 2 van 6 (de zes testers zijn verzonnen).
