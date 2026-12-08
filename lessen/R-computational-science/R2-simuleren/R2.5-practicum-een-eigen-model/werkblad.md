# Werkblad R2.5: Practicum: een eigen model

Naam: ............................................  Klas: ..............
Partner: .........................................  Mijn model (A tot F): ........

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bewaar dit werkblad tot en met R2.6. Je werkt in een tweetal: een typer en een meelezer, wissel regelmatig. Het model en de controle maken jullie samen; de vraag, de proeven, de conclusie en het verslag maak je alleen (R2.6).

## Opdracht in het kort

Je bouwt een model van een verschijnsel uit een ander vak, controleert het tegen iets wat je al weet (het **controlefeit**) en beantwoordt er in R2.6 een eigen vraag mee. Vandaag: de modelkaart en het begin van het programma.

## De vijf mijlpalen

| | mijlpaal | wanneer | afgetekend door |
| --- | --- | --- | --- |
| 1 | De modelkaart is goedgekeurd | R2.5, deel 1 | docent |
| 2 | Het model draait en klopt met het controlefeit | thuis, tonen aan het begin van R2.6 | buurtweetal, docent bij steekproef |
| 3 | Vraag en proefplan zijn goedgekeurd | R2.6 | docent |
| 4 | Proeven en conclusie staan er | R2.6 | docent |
| 5 | Verslag ingeleverd, gesprek gehad | inleverdatum: ................ | docent |

## Stap 1: kies een model uit het menu

| | verschijnsel | toestand | instellingen |
| --- | --- | --- | --- |
| A | Radioactief verval (natuurkunde) | aantal atomen dat nog over is | begin, kans per stap |
| B | Konijnen op een eiland (biologie) | aantal konijnen | begin, groei, plaats |
| C | Valschermspringer (natuurkunde) | snelheid in m/s | g, c (luchtweerstand) |
| D | Sparen en bijstorten (economie) | saldo in euro | begin, rente, inleg |
| E | Een medicijn in het bloed (biologie) | hoeveelheid in het bloed | dosis, afbraak, interval |
| F | Eigen idee, ik keur het goed | één getal dat per stap verandert | zelf bedenken |

Het epidemiemodel van R2.1 mag niet: dat is al gebouwd. Kies niet het moeilijkste, maar een model waar je een vraag over wilt stellen.

Gekozen: ........  Waarom: ..................................................................

## Stap 2: de modelkaart

| onderdeel | jouw antwoord |
| --- | --- |
| Verschijnsel (uit welk vak) | |
| Toestand (het getal dat per stap verandert, met eenheid) | |
| Modelregel (hoe wordt de nieuwe toestand uit de oude?) | |
| Instellingen (naam, waarde, eenheid) | |
| Begin en duur (begintoestand, tijdstap, aantal stappen) | |
| Controlefeit (iets wat je weet zonder het model) | |
| Aanname (alleen vwo: wat laat je weg of houd je gelijk?) | |

Een controlefeit is **geen** uitkomst van je eigen programma. Het is een meting of bekend feit, zoals de metingen in R2.3, maar dan voordat je het model bouwt. Voorbeelden: een eindwaarde, een formule, een tijd die je kent.

## Stap 3: twee stappen met de hand

Reken met de modelregel de eerste twee stappen met de hand uit. Schrijf elke tussenstap op.

| stap | toestand voor | berekening | toestand na |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

Laat nu **mijlpaal 1** aftekenen: toestand is één getal, instellingen hebben namen en getallen, controlefeit staat erbij, handrekening staat op papier. Afgetekend: ........ (paraaf docent)

## Stap 4: bouw het programma in vier stappen

Controleer na elke stap. Verschilt je programma van je handrekening, zoek dan eerst waarom.

1. **Eén stap.** Zet de instellingen en de begintoestand bovenaan, met namen. Doe één keer de modelregel en print het resultaat. Klopt het met je handrekening?
2. **De lus.** Zet de modelregel in een `for`-lus, eerst drie ronden. Klopt dat nog? Maak er daarna de hele duur van.
3. **De uitvoer.** Print niet elke stap als dat te veel is: bijvoorbeeld elke vijfde stap met `if stap % 5 == 0:`.
4. **Het controlefeit.** Leg de uitvoer naast je controlefeit. Klopt het? Zo niet, zoek de oorzaak en schrijf op wat het was.

Skelet (vul aan voor jouw model):

```python
toestand = ...        # begin
instelling = ...      # elke instelling met een eigen naam
for stap in range(1, ... + 1):
    toestand = ...    # de modelregel
    print(stap, round(toestand, 1))
```

## Planning en logboek

| wat | af voor | gedaan |
| --- | --- | --- |
| Mijlpaal 1 (modelkaart) | einde R2.5 | |
| Stap 4.1 en 4.2 (een stap en de lus) | einde R2.5 | |
| Stap 4.3 en 4.4 (uitvoer en controle) | thuis | |
| Mijlpaal 2 laten aftekenen | begin R2.6 | |

**Logboek.** Schrijf na elke keer werken drie regels: wat is af, wat ging mis (en de oorzaak), wat doe ik de volgende keer.

| datum | wat af is | wat mis ging en waarom | volgende keer |
| --- | --- | --- | --- |
| | | | |
| | | | |

## Beoordeling en eigen werk

Je krijgt punten voor zeven onderdelen, samen 100: modelkaart en model 25 (samen), controle van het model 10 (samen), vraag en proefplan 15, proeven en resultaten 15, conclusie 15, verslag 5 en uitleg in het gesprek 15 (alleen). Je cijfer is 1 plus 9 keer je punten gedeeld door 100 (zie R2.6).

- De vraag, de proeven, de conclusie en het verslag zijn je eigen werk, ook als je het model samen bouwt.
- Mag: hulp van je partner bij het model, een voorbeeld uit de les als hulp. Niet toegestaan: werk van iemand anders overschrijven, een programma laten schrijven door een ander of door een taalmodel zonder dat je het kunt uitleggen.
- Je moet je eigen code kunnen uitleggen in het gesprek. Lukt dat niet, dan krijg je eerst een gesprek en nog geen cijfer.
- Heb je hulp gebruikt (een website, een taalmodel, een voorbeeld)? Schrijf op waarvoor, in je logboek.
