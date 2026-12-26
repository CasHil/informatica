# Antwoorden O2.1: Een gebruikerstest opzetten

## Opdracht 1

Goede voorbeelden (er zijn er veel):

- "Je komt morgenochtend om acht uur aan op het station en wilt de stad in. Zorg dat er een fiets voor je klaarstaat."
- "Je hebt een afspraak om negen uur in de stad. Zorg dat je er op tijd bent, zonder bus."

Er staat een doel (een fiets, de stad in), een situatie (morgenochtend, afspraak) en geen schermwoorden.

Veelgemaakte fouten: "Huur een fiets via de app" (noemt de actie), "Open de app en kies Fiets huren" (een aanwijzing), "Kijk of de knop Huren werkt" (een vraag aan het product).

## Opdracht 2

Een goed testplan. Andere antwoorden zijn goed als alle vakken kloppen.

**a.** Kunnen bezoekers die de stad niet kennen binnen 2 minuten zonder hulp een deelfiets huren? Gelukt bij 4 van de 5 testers.

**b.** Vijf mensen die voor het eerst in de stad zijn en Fietsklik niet kennen, bijvoorbeeld gasten van de school, bezoekers of een ouder uit een andere stad.

**c.** Plan B: een klasgenoot die de stad niet goed kent. In het verslag staat dat het een klasgenoot was.

**d.** De taak van opdracht 1.

**e.** 1 Ik test de app, niet jou. 2 Denk hardop. 3 Wil je meedoen? Je mag altijd stoppen. 4 Je naam komt niet in het verslag.

**f.** Met één klasgenoot of familielid. Ik wil zien of de taak duidelijk is zonder dat ik iets hoef uit te leggen, en of 2 minuten haalbaar is.

Let op: de vraag heeft wie, taak, tijd en aantal; de taak heeft geen woorden van het scherm; de testers zijn de doelgroep en kennen de app niet; het draaiboek noemt stoppen en privacy; de proefronde telt niet mee.

Veelgemaakte fouten: "klasgenoten" als doelgroep; een vraag zonder criterium ("Werkt het huren goed?"); de proefronde meetellen; geen toestemming in het draaiboek.

## Opdracht 3 (vwo)

**a.** Nagerekend met `1 - (1 - p) ** n` voor n = 5.

| probleem | p | kans dat 5 testers het vinden |
| --- | --- | --- |
| zit op het beginscherm | 0,50 | 97% |
| een gemiddeld probleem | 0,31 | 84% |
| zit achter iets wat je zelden doet | 0,10 | 41% |

**b.** Vijf testers vinden de grote, makkelijke problemen bijna zeker, maar een zeldzaam probleem missen ze vaker wel dan niet. Ook goed: 31% is een gemiddelde uit andere projecten, en de formule gaat ervan uit dat testers elkaar niet beïnvloeden.

**c.** Het voorbeeldprogramma print `0.31 5` (net als in de tabel: bij 5 testers is de kans 84%, dus minstens 0,8). Aangepast met een `for`-lus:

```python
for p in (0.5, 0.31, 0.1, 0.05):
    n = 1
    while 1 - (1 - p) ** n < 0.8:
        n = n + 1
    print(p, n)
```

Uitvoer, elk paar op een eigen regel: 0.5 3, 0.31 5, 0.1 16, 0.05 32. Voor een zeldzaam probleem heb je veel meer testers nodig. Daarom schrijf je voor zo'n probleem liever een gerichte taak dan dat je meer mensen uitnodigt.

Veelgemaakte fout: `1 - (1 - p) * n` (keer in plaats van tot de macht). Dan wordt de "kans" al snel negatief (bij p = 0,31 en n = 5: −2,45), en stopt de `while`-lus van 3c nooit.

## Opdracht 4

Eigen antwoord. Een goed antwoord noemt iets wat de proefpersoon zei of deed (een waarneming) en een verandering die daaruit volgt, bijvoorbeeld: "Mijn moeder vroeg wat ze moest scannen. Ik haal het woord scan uit de taak." Een antwoord als "mijn moeder is niet handig" is een oordeel over de tester.

## Opdracht 5 (extra)

**a.** Bijvoorbeeld: "Je wilt iets met een fiets doen. Regel dat." Er staat geen schermwoord in, maar niemand weet wat het doel is.

**b.** Elke tester doet iets anders, dus je kunt niet zeggen of het gelukt is. In de proefronde had de persoon gevraagd wat er bedoeld wordt. Ook goed: een doel dat de tester zich niet kan voorstellen, of een taak die niet bij de testvraag past.

## Exit-ticket

1. Doel 1. Bijvoorbeeld: "Je boek moet morgen terug, maar je hebt het nog niet uit. Zorg dat je het langer mag houden." Een doel en een situatie, zonder menu, Lening of verlengen. Veelgemaakte fouten: "Ga naar het menu en verleng je lening" (een aanwijzing), "Verleng je boek via de app" (noemt de actie van het scherm).
2. Doel 2. Bijvoorbeeld: "Kunnen leden van 60 jaar of ouder binnen 3 minuten zonder hulp een boek laten vasthouden? Gelukt bij 4 van de 5 testers." Wie, taak, tijd, aantal. Veelgemaakte fouten: "Is de app handig voor ouderen?" (geen tijd of aantal), "Werkt het goed?" (niet te beantwoorden).
3. Doel 3. Ze zijn jong en kennen apps, dus ze lopen niet vast waar de doelgroep vastloopt. Een zin uit het draaiboek: ik test de app, niet jou; denk hardop; wil je meedoen? Je mag altijd stoppen; je naam komt niet in het verslag. Veelgemaakte fouten: alleen "ze zijn jong" zonder te zeggen dat ze daardoor niet vastlopen waar de doelgroep vastloopt; een zin die niet uit het draaiboek komt ("doe maar rustig aan").
